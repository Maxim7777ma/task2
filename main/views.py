from django.shortcuts import render, redirect
from django.urls import reverse
from django.utils.translation import get_language
from django.views.decorators.http import require_POST
from django.views.decorators.csrf import csrf_protect
from django.http import JsonResponse
import json

from .models import (
    Company, LandingConfig, Service,
    AboutSection, TeamOnDemand, WorkStep,
    ContactConfig, FooterLink, Lead
)

def home(request):
    lang = get_language() or "en"

    company = Company.objects.language(lang).first()
    config = LandingConfig.objects.language(lang).filter(is_active=True).first()
    about = AboutSection.objects.language(lang).filter(is_active=True).first()
    team = TeamOnDemand.objects.language(lang).filter(is_active=True).first()
    steps = WorkStep.objects.language(lang).filter(published=True)
    contact_cfg = ContactConfig.objects.language(lang).filter(is_active=True).first()
    services = (
        Service.objects.language(lang)
        .filter(published=True)
        .prefetch_related("translations", "features__translations")
        .order_by("order", "id")
    )
    footer_links = FooterLink.objects.language(lang).filter(published=True).order_by("order", "id")

    map_address = " ".join(filter(None, [
        getattr(company, "address1", "") or "",
        getattr(company, "address2", "") or "",
    ])).strip() or "1111B S Governors Ave STE 48240 Dover, DE 19904"

    return render(request, "main/index.html", {
        "company": company,
        "config": config,
        "about": about,
        "team": team,
        "steps": steps,
        "contact_cfg": contact_cfg,
        "services": services,
        "footer_links": footer_links,
        "MAP_ADDRESS": map_address,
    })


# main/views.py
import json
from django.http import JsonResponse
from django.views.decorators.http import require_POST
from django.views.decorators.csrf import csrf_protect

from django.conf import settings
from django.core.mail import send_mail

from .models import Lead

@require_POST
@csrf_protect
def contact_submit_json(request):
    try:
        data = json.loads(request.body.decode("utf-8"))
    except Exception:
        return JsonResponse({"ok": False, "error": "invalid_json"}, status=400)

    name = (data.get("name") or "").strip()
    work_email = (data.get("work_email") or "").strip()
    company = (data.get("company") or "").strip()
    message = (data.get("message") or "").strip()
    honeypot = (data.get("website") or "").strip()

    # NEW fields
    country_name = (data.get("country_name") or "").strip()
    country_iso2 = (data.get("country_iso2") or "").strip().upper()
    dial_code = (data.get("dial_code") or "").strip()
    phone_e164 = (data.get("phone_e164") or "").strip()

    if honeypot:
        return JsonResponse({"ok": True})

    errors = {}
    if not name: errors["name"] = "Required"
    if not work_email or "@" not in work_email: errors["work_email"] = "Invalid email"
    # телефон не обязателен, но если передан — пусть начинается с "+"
    if phone_e164 and not phone_e164.startswith("+"):
        phone_e164 = ""

    if errors:
        return JsonResponse({"ok": False, "errors": errors}, status=422)

    lead = Lead.objects.create(
        name=name,
        work_email=work_email,
        company=company,
        message=message,
        lang=get_language() or "en",
        country_name=country_name,
        country_iso2=country_iso2,
        dial_code=dial_code,
        phone_e164=phone_e164,
    )

    # === Email уведомление ===
    to_email = getattr(settings, "CONTACT_INBOX_EMAIL", "")  # или config из БД
    if to_email:
        subject = f"[Lead] {name} — {company or '-'}"
        lines = [
            f"Name: {name}",
            f"Work email: {work_email}",
            f"Company: {company or '-'}",
            f"Country: {country_name or '-'} ({country_iso2 or '-'})",
            f"Phone: {phone_e164 or (dial_code or '-')}",
            f"Message:\n{message or '-'}",
        ]
        try:
            send_mail(
                subject=subject,
                message="\n".join(lines),
                from_email=getattr(settings, "DEFAULT_FROM_EMAIL", "no-reply@localhost"),
                recipient_list=[to_email],
                fail_silently=True,
            )
        except Exception:
            pass

    return JsonResponse({"ok": True, "id": lead.id})
