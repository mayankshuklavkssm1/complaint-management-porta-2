(function(){
  var form=document.getElementById('complaint-form'),
      list=document.getElementById('list'),
      note=document.getElementById('received'),
      n=1000;
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var f=new FormData(form),
        ref='CMP-'+(++n),
        empty=document.getElementById('empty-row');
    if(empty)empty.remove();
    var tr=document.createElement('tr'),
        cells=[ref,f.get('subject'),f.get('category'),
          new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})];
    cells.forEach(function(t){var td=document.createElement('td');td.textContent=t;tr.appendChild(td);});
    var td=document.createElement('td'),tag=document.createElement('span');
    tag.className='tag open';tag.textContent='Open';td.appendChild(tag);tr.appendChild(td);
    list.prepend(tr);
    note.textContent='Complaint received. Your reference number is '+ref+'.';
    note.classList.add('show');
    form.reset();
    document.getElementById('track').scrollIntoView();
  });
})();
alert("You Succesfully register the complaint");
