/* Main JS for interactions and biodata loading */
(function($){
  $(function(){
    // small page-loaded notice
    const $notice = $('#pageNotice');
    if($notice.length){
      $notice.text('Page loaded — welcome!');
      setTimeout(()=> $notice.fadeOut(1200), 2800);
    }

    // color change button
    $('#colorBtn').on('click', function(){
      const randomColor = '#'+Math.floor(Math.random()*16777215).toString(16).padStart(6,'0');
      $(this).css('background', randomColor);
      $(this).css('box-shadow', '0 6px 18px rgba(0,0,0,0.08)');
    });

    // If biodata container exists, load JSON
    const $biodata = $('#biodata-container');
    if($biodata.length){
      // show loading state
      $biodata.html('<p class="small">Loading biodata...</p>');
      $.getJSON('js/biodata.json')
        .done(function(data){
          renderBiodata($biodata, data);
        })
        .fail(function(){
          $biodata.html('<p class="small">Failed to load biodata. Run a local server to fetch JSON.</p>');
        });
    }
  });

  function renderBiodata($el, data){
    const html = [];
    html.push(`<h3>${escapeHtml(data.name)}</h3>`);
    html.push(`<p class="small">${escapeHtml(data.title)} — Age: ${escapeHtml(String(data.age))}</p>`);
    html.push(`<div class="row"><strong>Contact</strong><span>${escapeHtml(data.contact.email)} | ${escapeHtml(data.contact.phone)}</span></div>`);

    if(data.skills && data.skills.length){
      html.push('<h4>Skills</h4><ul>');
      data.skills.forEach(s=> html.push(`<li>${escapeHtml(s)}</li>`));
      html.push('</ul>');
    }

    if(data.education && data.education.length){
      html.push('<h4>Education</h4><table><tbody>');
      data.education.forEach(e=>{
        html.push(`<tr><td>${escapeHtml(e.year)}</td><td>${escapeHtml(e.qualification)}</td><td>${escapeHtml(e.institution)}</td></tr>`);
      });
      html.push('</tbody></table>');
    }

    if(data.interests && data.interests.length){
      html.push('<h4>Interests</h4>');
      html.push('<p class="small">'+escapeHtml(data.interests.join(', '))+'</p>');
    }

    $el.html(html.join(''));
  }

  function escapeHtml(str){
    return String(str).replace(/[&<>"']/g, function(m){
      return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]);
    });
  }

})(jQuery);
