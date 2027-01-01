(() => {
  const form = document.querySelector('.p19 form')
  if (!form) return
  const {service, message} = form.elements
  const params = new URLSearchParams(location.search)
  const plan = params.get('plan')
  if (['Starter','Creator','Business'].includes(plan)) {
    message.value = plan === 'Business' ? 'I would like a custom quote for the Business package. ' : 'I am interested in the ' + plan + ' package. '
  }
  const selected = params.get('service')
  if (selected && [...service.options].some(option => option.value === selected)) {
    service.value = selected
    const study=params.get('study')
    const reference=JSON.parse(form.dataset.references)[service.selectedIndex-1]?.[study]
    if (/^[0-2]$/.test(study)&&reference) message.value='I’m interested in '+selected.toLowerCase()+'. The '+reference+' example caught my eye. '
    const intent=params.get('intent')
    if (/^[0-3]$/.test(intent)) message.value += JSON.parse(form.dataset.intents)[selected]?.[intent] || ''
  }

  const required = [...form.querySelectorAll('[required]')]
  const progress = form.querySelector('output')
  const status = form.querySelector('[role="status"]')
  const fields = form.querySelector('fieldset')
  const submit = form.querySelector('button')
  const initial = submit.textContent
  if (!form.elements.access_key.value) submit.textContent='Continue by email ↗'
  function update() {
    for (const field of required) {
      field.setCustomValidity(field.value && !field.value.trim() ? 'Please enter a value.' : '')
    }
    const complete = required.filter(field => field.value.trim() && field.validity.valid)
    progress.textContent = complete.length + ' / ' + required.length + ' complete'
  }
  form.addEventListener('input', () => {
    status.textContent = ''
    update()
  })
  update()

  form.addEventListener('submit', async event => {
    event.preventDefault()
    if (fields.disabled || form.elements.botcheck.checked) return
    update()
    if (!form.reportValidity()) return
    const body = new FormData(form)
    for (const [key,value] of body) body.set(key,value.trim())
    if (!body.get('access_key')) {
      const email=document.querySelector('a[href^="mailto:"]')
      const address=email.getAttribute('href')
      const subject=encodeURIComponent('Project enquiry — '+service.value)
      const text=['name','email','phone','message'].map(k=>body.get(k)).filter(Boolean).join('\n')
      status.textContent='Send the draft in your email app, or use the studio email link.'
      location.href=address+'?subject='+subject+'&body='+encodeURIComponent(text)
      return
    }
    fields.disabled = true
    submit.textContent = 'Sending…'
    status.textContent = ''
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 20000)
    try {
      const response = await fetch(form.action, {method:'POST', body, signal:controller.signal})
      const result = await response.json()
      if (!response.ok || result.success !== true) {
        throw new Error('Submission declined')
      }
      form.reset()
      update()
      status.dataset.state = 'sent'
      status.textContent = 'Message sent! We’ll get back to you within 24 hours.'
    } catch {
      status.dataset.state = 'error'
      status.textContent = 'We couldn’t confirm delivery. Please try again or contact us by email.'
    } finally {
      clearTimeout(timeout)
      fields.disabled = false
      submit.textContent = initial
    }
  })
})()
