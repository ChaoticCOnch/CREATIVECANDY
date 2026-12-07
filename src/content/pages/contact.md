---
# Form field types: text, email, tel, url, date, textarea, select, radio, budget.
# select and radio need options; budget takes the currencies as options.
placeholder: false
title: Contact
description: Start a project with Creative Candy. Tell me about your roaster, game, band or local business. I reply within one working day.
label: Contact
heading: Let's make something worth collecting.
form:
  name: contact
  submit: Send it
  requiredNote: Fields marked required need filling in.
  fields:
    - { name: name, label: Name, type: text, required: true, autocomplete: name }
    - { name: email, label: Email, type: email, required: true, autocomplete: email }
    - { name: project, label: Brand or project name, type: text, autocomplete: organization }
    - name: kit
      label: Which kit?
      type: select
      options: [Roaster, Steam Page, Band, South Africa, Not sure]
    - name: budget
      label: Rough budget
      type: budget
      options: [GBP, USD, ZAR]
    - { name: deadline, label: Deadline, type: text }
    - { name: message, label: Tell me about it, type: textarea, required: true }
formNote: Prefer email?
success:
  heading: Got it. Thanks.
  text: I reply within one working day. In the meantime, have a look at the work.
  link: { label: See the work, href: /work/ }
---
