const configured=process.env.WEB3FORMS_ACCESS_KEY||''
const publicFormKey=/^[a-z0-9-]{36}$/i.test(configured)?configured:''
module.exports = services => `
<div class="grid">
  <div>
    <h3>Kovaipudur, Coimbatore</h3>
    <p>Tamil Nadu, India</p>
    <a href="tel:+919384084213">+91 93840 84213</a>
    <p><a href="mailto:indrajith.skittex@zohomail.in">indrajith.skittex@zohomail.in</a></p>
    <a href="https://wa.me/919384084213">Chat on WhatsApp ↗</a>
  </div>
  <form data-references='${JSON.stringify(require("./field.cjs").references).replaceAll("'","&#39;")}' data-intents='${require("./studio.cjs").intents(services)}' method="post" action="https://api.web3forms.com/submit">
    <input type="hidden" name="access_key" value="${publicFormKey}">
    <input type="checkbox" name="botcheck" hidden tabindex="-1" autocomplete="off">
    <div class="brief-status"><small>Project brief</small><output></output></div>
    <fieldset>
      <label>Full name<input required name="name" autocomplete="name" maxlength="120"></label>
      <label>Email address<input required type="email" name="email" autocomplete="email" maxlength="254"></label>
      <label>Phone number (optional)<input type="tel" name="phone" autocomplete="tel" maxlength="35"></label>
      <label>Service required<select required name="service">
        <option value="">Select a service</option>
        ${services.concat('Other').map(s=>'<option>'+s+'</option>').join('')}
      </select></label>
      <label>Message<textarea required name="message" placeholder="Tell us about your project…" maxlength="5000"></textarea></label>
      <button class="btn hot" type="submit">Send message ↗</button>
    </fieldset>
    <p role="status" aria-live="polite"></p>
  </form>
</div>`

