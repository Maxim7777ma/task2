# main/admin.py
from django.contrib import admin
from django.utils.html import format_html
from django.utils.translation import gettext_lazy as _
from parler.admin import TranslatableAdmin, TranslatableTabularInline

from .models import (
    Company, LandingConfig, Service, ServiceFeature,
    AboutSection, AboutBenefit, TeamOnDemand, WorkStep,
    ContactConfig, Lead, FooterLink
)

# ---------- Company ----------
@admin.register(Company)
class CompanyAdmin(TranslatableAdmin):
    list_display = ("__str__", "phone_primary", "email_primary", "logo_thumb")
    search_fields = (
        "translations__name",
        "translations__address1",
        "translations__address2",
        "phone_primary",
        "phone_secondary",
        "email_primary",
        "email_secondary",
    )
    fieldsets = (
        (_("Not translatable"), {
            "fields": (
                ("phone_primary", "phone_secondary"),
                ("email_primary", "email_secondary"),
                "logo",
                "logo_preview",
            )
        }),
        (_("Translatable"), {
            "fields": ("name", "address1", "address2")
        }),
    )
    readonly_fields = ("logo_preview",)

    def logo_preview(self, obj):
        if obj.logo:
            return format_html(
                '<img src="{}" style="height:60px;max-width:160px;object-fit:contain;'
                'border:1px solid #eee;padding:4px;border-radius:6px;" />',
                obj.logo.url,
            )
        return _("No logo")
    logo_preview.short_description = _("Logo preview")

    def logo_thumb(self, obj):
        if obj.logo:
            return format_html('<img src="{}" style="height:32px;object-fit:contain;" />', obj.logo.url)
        return "-"
    logo_thumb.short_description = _("Logo")


# ---------- LandingConfig ----------
@admin.register(LandingConfig)
class LandingConfigAdmin(TranslatableAdmin):
    list_display = ("__str__", "is_active", "is_dark", "accent_blue", "accent_brown")
    list_editable = ("is_active",)
    fieldsets = (
        (_("Translatable"), {
            "fields": ("hero_title", "hero_subtitle", "hero_cta_text", "hero_cta_url", "footer_note")
        }),
        (_("Theme"), {
            "fields": ("is_dark", "accent_blue", "accent_brown", "is_active")
        }),
    )


# ---------- Services ----------
class ServiceFeatureInline(TranslatableTabularInline):
    model = ServiceFeature
    extra = 1
    fields = ("text", "order")
    ordering = ("order",)

@admin.register(Service)
class ServiceAdmin(TranslatableAdmin):
    list_display = ("__str__", "slug", "order", "published", "icon_thumb")
    list_editable = ("order", "published")
    search_fields = ("translations__title", "translations__short", "slug")
    inlines = [ServiceFeatureInline]
    fieldsets = (
        (_("Base"), {"fields": ("slug", "order", "published", "icon", "icon_preview")}),
        (_("Translatable"), {"fields": ("title", "short", "body", "cta_text", "cta_url")}),
    )
    readonly_fields = ("icon_preview",)

    def icon_preview(self, obj):
        if obj.icon:
            return format_html(
                '<img src="{}" style="height:60px;object-fit:contain;'
                'border:1px solid #eee;padding:4px;border-radius:6px;" />', obj.icon.url)
        return _("No icon")

    def icon_thumb(self, obj):
        if obj.icon:
            return format_html('<img src="{}" style="height:28px;object-fit:contain;" />', obj.icon.url)
        return "-"


# ---------- About (WITH TranslatableTabularInline!) ----------
class AboutBenefitInline(TranslatableTabularInline):
    model = AboutBenefit
    extra = 0
    fields = ("text", "details", "order")
    ordering = ("order",)

@admin.register(AboutSection)
class AboutSectionAdmin(TranslatableAdmin):
    list_display = ("__str__", "is_active")
    list_editable = ("is_active",)
    fieldsets = (
        (_("Translatable"), {
            "fields": (
                "title",
                "blurb",
                "specialization",
                "specialization_detail",
                "geography",
                "geography_detail",
                "benefits_title",
            )
        }),
        (None, {"fields": ("is_active",)}),
    )
    inlines = [AboutBenefitInline]


# ---------- Team / Steps / Contact / Leads / Footer ----------
@admin.register(TeamOnDemand)
class TeamOnDemandAdmin(TranslatableAdmin):
    list_display = ("__str__", "is_active")
    list_editable = ("is_active",)
    fieldsets = (
        (_("Translatable"), {"fields": ("title", "blurb", "cta_text", "cta_url")}),
        (_("Flags"), {"fields": ("is_active",)}),
    )

@admin.register(WorkStep)
class WorkStepAdmin(TranslatableAdmin):
    list_display = ("__str__", "order", "published")
    list_editable = ("order", "published")
    fields = ("order", "published", "title", "text")

@admin.register(ContactConfig)
class ContactConfigAdmin(TranslatableAdmin):
    list_display = ("__str__", "is_active")
    list_editable = ("is_active",)
    fieldsets = (
        (_("Translatable"), {
            "fields": (
                "title","subtitle","send_label",
                "name_label","email_label","company_label","message_label"
            )
        }),
        (_("Flags"), {"fields": ("is_active",)}),
    )

@admin.register(Lead)
class LeadAdmin(admin.ModelAdmin):
    list_display = ("name","work_email","company","lang","created_at")
    search_fields = ("name","work_email","company","message")

@admin.register(FooterLink)
class FooterLinkAdmin(TranslatableAdmin):
    list_display = ("__str__", "key", "url", "order", "published")
    list_editable = ("url","order","published")
    search_fields = ("translations__label","key","url")
