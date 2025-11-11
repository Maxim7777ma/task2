from django.db import models
from django.utils.translation import gettext_lazy as _
from parler.models import TranslatableModel, TranslatedFields

from .utils import to_webp_uploaded


class Company(TranslatableModel):
    """
    Данные для лендинга:
    - name (переводимый)
    - address1/address2 (переводимые)
    - два телефона, два e-mail (не переводимые)
    - логотип (автоконвертация в WebP)
    """

    # НЕ переводимые поля
    phone_primary = models.CharField(_("Primary phone"), max_length=32, blank=True)
    phone_secondary = models.CharField(_("Secondary phone"), max_length=32, blank=True)

    email_primary = models.EmailField(_("Primary email"), blank=True)
    email_secondary = models.EmailField(_("Secondary email"), blank=True)

    logo = models.ImageField(_("Logo"), upload_to="company/", blank=True, null=True)

    # ПЕРЕВОДИМЫЕ поля
    translations = TranslatedFields(
        name=models.CharField(_("Company name"), max_length=255),
        address1=models.CharField(_("Address 1"), max_length=255, blank=True),
        address2=models.CharField(_("Address 2"), max_length=255, blank=True),
    )

    class Meta:
        verbose_name = _("Company")
        verbose_name_plural = _("Companies")

    def __str__(self):
        # безопасно тянуть name (через parler): при отсутствии — fallback на pk
        try:
            return self.safe_translation_getter("name") or f"Company #{self.pk}"
        except Exception:
            return f"Company #{self.pk}"

    def save(self, *args, **kwargs):
        """
        Если загружают PNG/JPG/SVG и т.п. — конвертим в WebP до сохранения.
        Повторно не перегоним, если уже .webp.
        """
        if self.logo and not str(self.logo.name).lower().endswith(".webp"):
            try:
                self.logo = to_webp_uploaded(self.logo, quality=85)
            except Exception:
                # не ломаем сохранение, если Pillow не смог — просто оставим как есть
                pass
        super().save(*args, **kwargs)



from django.db import models
from django.utils.text import slugify
from django.utils.translation import gettext_lazy as _
from parler.models import TranslatableModel, TranslatedFields

from .utils import to_webp_uploaded


class LandingConfig(TranslatableModel):
    """
    Общие тексты лендинга (всё переводимое):
    - заголовки hero, подпись, CTA-кнопка и её URL
    - тексты футера/призывов
    Непереводимые: цвета/оформление (настройки темы).
    """
    # Переводимые
    translations = TranslatedFields(
        hero_title=models.CharField(_("Hero title"), max_length=200, blank=True),
        hero_subtitle=models.TextField(_("Hero subtitle"), blank=True),
        hero_cta_text=models.CharField(_("Hero CTA text"), max_length=80, blank=True),
        hero_cta_url=models.CharField(_("Hero CTA URL"), max_length=300, blank=True),
        footer_note=models.CharField(_("Footer note"), max_length=200, blank=True),
    )

    # Непереводимые (оформление)
    accent_blue = models.CharField(_("Accent blue"), max_length=7, default="#1d4ed8")   # синий
    accent_brown = models.CharField(_("Accent brown"), max_length=7, default="#8B5E3C") # коричневый
    is_dark = models.BooleanField(_("Dark theme"), default=True)
    is_active = models.BooleanField(_("Active"), default=True)

    class Meta:
        verbose_name = _("Landing config")
        verbose_name_plural = _("Landing configs")

    def __str__(self):
        return self.safe_translation_getter("hero_title") or f"LandingConfig #{self.pk}"


class Service(TranslatableModel):
    """
    Карточка раздела услуги (10 штук по ТЗ).
    Переводимые: заголовок, краткое описание, развернутый текст, текст и URL кнопки.
    """
    slug = models.SlugField(_("Slug"), max_length=80, unique=True)
    order = models.PositiveIntegerField(_("Order"), default=0)
    published = models.BooleanField(_("Published"), default=True)

    # Иконка/картинка (опционально, авто-конверт в webp)
    icon = models.ImageField(_("Icon"), upload_to="services/", blank=True, null=True)

    translations = TranslatedFields(
        title=models.CharField(_("Title"), max_length=160),
        short=models.CharField(_("Short description"), max_length=280, blank=True),
        body=models.TextField(_("Body"), blank=True),
        cta_text=models.CharField(_("CTA text"), max_length=80, blank=True),
        cta_url=models.CharField(_("CTA URL"), max_length=300, blank=True),
    )

    class Meta:
        ordering = ["order", "id"]
        verbose_name = _("Service")
        verbose_name_plural = _("Services")

    def __str__(self):
        return self.safe_translation_getter("title") or self.slug

    def save(self, *args, **kwargs):
        if not self.slug and self.safe_translation_getter("title"):
            self.slug = slugify(self.safe_translation_getter("title"))
        if self.icon and not str(self.icon.name).lower().endswith(".webp"):
            try:
                self.icon = to_webp_uploaded(self.icon, quality=85)
            except Exception:
                pass
        super().save(*args, **kwargs)


class ServiceFeature(TranslatableModel):
    """
    Буллеты (пункты преимуществ) для каждой услуги.
    Всё переводимое.
    """
    service = models.ForeignKey(
        Service, on_delete=models.CASCADE, related_name="features", verbose_name=_("Service")
    )
    order = models.PositiveIntegerField(_("Order"), default=0)

    translations = TranslatedFields(
        text=models.CharField(_("Text"), max_length=200),
    )

    class Meta:
        ordering = ["service", "order", "id"]
        verbose_name = _("Service feature")
        verbose_name_plural = _("Service features")

    def __str__(self):
        return self.safe_translation_getter("text") or f"Feature #{self.pk}"



from django.db import models
from django.utils.translation import gettext_lazy as _
from parler.models import TranslatableModel, TranslatedFields

# === ABOUT ===
class AboutSection(TranslatableModel):
    translations = TranslatedFields(
        title=models.CharField(_("Title"), max_length=160, default="About Us"),
        blurb=models.TextField(_("Blurb"), blank=True),

        # показываем в «шапке» About
        specialization=models.CharField(_("Specialization"), max_length=200, blank=True),
        geography=models.CharField(_("Geography"), max_length=200, blank=True),
        benefits_title=models.CharField(_("Benefits title"), max_length=160, blank=True),

        # НОВЫЕ поля — раскрываемые детали (переводимые)
        specialization_detail=models.TextField(_("Specialization details"), blank=True),
        geography_detail=models.TextField(_("Geography details"), blank=True),
    )
    is_active = models.BooleanField(default=True)

    class Meta:
        verbose_name = _("About section")
        verbose_name_plural = _("About sections")

    def __str__(self):
        return self.safe_translation_getter("title") or f"About #{self.pk}"


class AboutBenefit(TranslatableModel):
    about = models.ForeignKey(AboutSection, on_delete=models.CASCADE, related_name="benefits")
    order = models.PositiveIntegerField(default=0)
    translations = TranslatedFields(
        text=models.CharField(_("Text"), max_length=200),
        # НОВОЕ поле — раскрываемые детали (переводимые)
        details=models.TextField(_("Details"), blank=True),
    )

    class Meta:
        ordering = ["order", "id"]
        verbose_name = _("About benefit")
        verbose_name_plural = _("About benefits")

    def __str__(self):
        return self.safe_translation_getter("text") or f"Benefit #{self.pk}"

# === TEAM-ON-DEMAND ===
class TeamOnDemand(TranslatableModel):
    translations = TranslatedFields(
        title=models.CharField(_("Title"), max_length=160, default="Team on Demand"),
        blurb=models.TextField(_("Blurb"), blank=True),
        cta_text=models.CharField(_("CTA text"), max_length=80, blank=True),
        cta_url=models.CharField(_("CTA url"), max_length=300, blank=True),
    )
    is_active = models.BooleanField(default=True)

    class Meta:
        verbose_name = _("Team-on-Demand")
        verbose_name_plural = _("Team-on-Demand")

    def __str__(self):
        return self.safe_translation_getter("title") or f"Team-on-Demand #{self.pk}"


# === HOW WE WORK ===
class WorkStep(TranslatableModel):
    order = models.PositiveIntegerField(default=0)
    translations = TranslatedFields(
        title=models.CharField(_("Title"), max_length=160),
        text=models.TextField(_("Text"), blank=True),
    )
    published = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = _("Work step")
        verbose_name_plural = _("Work steps")

    def __str__(self):
        return self.safe_translation_getter("title") or f"Step #{self.order}"


# === CONTACT ===
class ContactConfig(TranslatableModel):
    translations = TranslatedFields(
        title=models.CharField(_("Title"), max_length=160, default="Contact"),
        subtitle=models.CharField(_("Subtitle"), max_length=200, blank=True),
        send_label=models.CharField(_("Send button label"), max_length=80, default="Send Message"),
        name_label=models.CharField(_("Name label"), max_length=80, default="Name"),
        email_label=models.CharField(_("Work email label"), max_length=80, default="Work email"),
        company_label=models.CharField(_("Company label"), max_length=80, default="Company"),
        message_label=models.CharField(_("Message label"), max_length=80, default="Message"),
    )
    is_active = models.BooleanField(default=True)

    class Meta:
        verbose_name = _("Contact config")
        verbose_name_plural = _("Contact configs")

    def __str__(self):
        return self.safe_translation_getter("title") or f"Contact #{self.pk}"


class Lead(models.Model):
    name = models.CharField(max_length=160)
    work_email = models.EmailField()
    company = models.CharField(max_length=160, blank=True)
    message = models.TextField(blank=True)

    # NEW: телефон + страна
    country_name = models.CharField(max_length=100, blank=True)
    country_iso2 = models.CharField(max_length=2, blank=True)     # "US", "UA" и т.д.
    dial_code = models.CharField(max_length=8, blank=True)        # "+1", "+380"
    phone_e164 = models.CharField(max_length=20, blank=True)      # готовый "+123456..."

    lang = models.CharField(max_length=10, default="en")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = _("Lead")
        verbose_name_plural = _("Leads")

    def __str__(self):
        return f"{self.name} <{self.work_email}>"


# === FOOTER LINKS ===
class FooterLink(TranslatableModel):
    key = models.SlugField(_("Key"), max_length=50, unique=True, help_text="privacy / terms / cookies")
    url = models.CharField(_("URL"), max_length=300)
    translations = TranslatedFields(
        label=models.CharField(_("Label"), max_length=120),
    )
    order = models.PositiveIntegerField(default=0)
    published = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = _("Footer link")
        verbose_name_plural = _("Footer links")

    def __str__(self):
        return self.safe_translation_getter("label") or self.key
