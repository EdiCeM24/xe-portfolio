from django import  forms
from phonenumber_field.formfields import PhoneNumberField, country_code
from django.forms.widgets import PasswordInput, TextInput, Textarea
from django.contrib.auth.forms import UserCreationForm, AuthenticationForm
from django.core.validators import EmailValidator, RegexValidator
from django.contrib.auth.models import User
from django.contrib.auth.forms import PasswordResetForm
from django.contrib.auth.tokens import default_token_generator
from django.contrib.sites.shortcuts import get_current_site
from django.core.mail import EmailMessage
from django.template.loader import render_to_string
from django.utils.encoding import force_bytes
from django.utils.http import urlsafe_base64_encode
from .models import Contact
from django.contrib.auth import get_user_model



class PhoneValidator(RegexValidator):
    regex = r'^\d{15}$'
    message = 'Invalid phone number'

class ContactForm(forms.ModelForm):
    class Meta:
        model = Contact
        fields = ['first_name', 'last_name', 'email', 'phone_number', 'website', 'company_name', 'subject', 'message']

        first_name = forms.CharField(widget=forms.TextInput())
        last_name = forms.CharField(widget=forms.TextInput())
        email = forms.CharField(widget=forms.TextInput())
        phone_number = forms.CharField(validators=[PhoneValidator()])
        website = forms.CharField(widget=forms.URLInput())
        company_name = forms.CharField(widget=forms.TextInput())
        subject = forms.CharField(widget=forms.TextInput())
        message = forms.CharField(widget=forms.Textarea())