from django.urls import path
from .views import home, contact_submit_json  # ← новый

urlpatterns = [
    path("", home, name="home"),
    path("api/lead/", contact_submit_json, name="api_lead"),  # ← POST JSON
]
