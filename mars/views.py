from django.shortcuts import render, redirect
from .models import *
from django.contrib.auth.models import auth, User
from django.http import HttpResponse
from django.db import IntegrityError
from django.urls import reverse_lazy
import uuid
from django.conf import settings
from django.template.loader import render_to_string
from .forms import *
from django.contrib.auth import authenticate, login, logout
from django.contrib import messages
from django.core.mail import send_mail, EmailMessage
from django.utils import timezone
from django.urls import reverse
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from django.core.exceptions import ValidationError
from django.core.validators import RegexValidator
from django.conf import settings
from django.contrib.auth import authenticate, login as auth_login, logout
#from blogs.models import UserProfile


def home(request):
  if request.method == "POST":
    contacts = Contact()

    first_name = request.POST.get('first_name')
    last_name = request.POST.get('last_name')
    email = request.POST.get('email')
    website = request.POST.get('website')
    company_name = request.POST.get('company_name')
    phone_number = request.POST.get('phone_number')
    subject = request.POST.get('subject')
    message = request.POST.get('message')

    # Here you can handle the form data, e.g., save it to the database or
    if User.objects.filter(email=email):
      messages.error(request, 'The same email address, please change the email.')

    try:
      contacts.first_name = first_name
      contacts.last_name = last_name
      contacts.email = email
      contacts.subject = subject
      contacts.phone_number = phone_number
      contacts.company_name = company_name
      contacts.website = website
      contacts.message = message

      messages.success(request, 'Your message is submitted successfully. Thanks!')
      contacts.save()  # The error for contact page when submitted is pointed here.

      return redirect('home')

    except ValidationError as e:
      messages.error(request, e.messages)
      contacts = ContactForm()   #return redirect('contact')
    

  return render(request, 'home/index.html')



