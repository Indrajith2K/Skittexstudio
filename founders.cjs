module.exports = ({link,label,works,grid}) => `
<section id="team">
  ${label('Kovaipudur · Coimbatore')}
  <h2>Meet the <em>founders.</em></h2>
  <div class="portraits">
    <figure><img src="/founder-i.jpg" width="1920" height="2560" loading="lazy" alt="Indrajith in the hills">
      <figcaption><h3>Indrajith</h3><p>CEO & Founder</p></figcaption></figure>
    <figure><img src="/founder-d.jpg" width="1600" height="1342" loading="lazy" alt="Dwarkesh among the trees">
      <figcaption><h3>Dwarkesh</h3><p>Co-Founder & CTO</p></figcaption></figure>
  </div>
</section>
<section class="studio-story">
  <div>${label('Our studio story')}<h2>Two sides of <em>Skittex.</em></h2></div>
  <div>
    <p>Indrajith and Dwarkesh lead Skittex from Kovaipudur, Coimbatore. Our work moves between client briefs and tools we build and run ourselves.</p>
    <p>Take a travel website. The photograph gets you thinking about a trip. Then you want to know how many days you need, what it costs and where to ask a question. For D2R Holidays, that meant giving the itinerary as much thought as the opening image.</p>
    ${link(23,'Explore the D2R Holidays project ↗')}
    <p>Our own products start with smaller moments. A team needs to sketch an idea during a call. Friends want a photo strip without finding a booth. Those moments shaped Skidraw’s guest canvas and SnapBooth’s layout picker.</p>
    <p>We bring those lessons back to client work. Before we settle on a layout, we ask what someone should be able to do on their first visit.</p>
  </div>
</section>
${grid(works[6]+works[4])}`

