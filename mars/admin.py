from django.contrib import admin
from .models import *


class ContactAdmin(admin.ModelAdmin):
    list_display = ('first_name', 'last_name', 'email', 'phone_number', 'website', 'company_name', 'subject', 'message')






admin.site.register(Contact, ContactAdmin)


