(function(){
  // 漫畫庫卡片
  var grid=document.getElementById('comic-grid');
  if(grid&&window.COMICS){
    var limit=parseInt(grid.dataset.limit||'99',10);
    var list=window.COMICS.slice().reverse().slice(0,limit);
    grid.innerHTML=list.map(function(c){
      return '<a class="card" href="read.html?ep='+c.id+'&p=1">'
        +'<img src="assets/comics/'+c.id+'/p1.webp" alt="'+c.title+' 封面" loading="lazy">'
        +'<div class="body"><div class="code">'+c.code+' · '+c.series+'</div>'
        +'<h3>'+c.title+'</h3><p>'+c.desc+'</p>'
        +'<span class="tag">'+c.stage+' · '+c.pages+' 頁</span></div></a>';
    }).join('');
  }
  // 閱讀頁
  var reader=document.getElementById('reader');
  if(reader&&window.COMICS){
    var q=new URLSearchParams(location.search);
    var ep=q.get('ep')||'mm-c001';
    var comic=window.COMICS.find(function(c){return c.id===ep;})||window.COMICS[0];
    var p=Math.min(Math.max(parseInt(q.get('p')||'1',10)||1,1),comic.pages);
    document.title=comic.title+'（'+p+'/'+comic.pages+'）｜Candy 信箱';
    document.getElementById('reader-title').textContent=comic.title;
    document.getElementById('reader-code').textContent=comic.code+' · '+comic.series;
    var img=document.getElementById('reader-img');
    img.src='assets/comics/'+comic.id+'/p'+p+'.webp';
    img.alt=comic.title+' 第 '+p+' 頁';
    document.getElementById('reader-progress').textContent='第 '+p+' / '+comic.pages+' 頁';
    var prev=document.getElementById('reader-prev'),next=document.getElementById('reader-next');
    if(p>1){prev.href='read.html?ep='+comic.id+'&p='+(p-1);}else{prev.setAttribute('aria-disabled','true');}
    if(p<comic.pages){next.href='read.html?ep='+comic.id+'&p='+(p+1);}
    else{
      var idx=window.COMICS.indexOf(comic);
      var nxt=window.COMICS[idx+1];
      if(nxt){next.textContent='下一話 ▸';next.href='read.html?ep='+nxt.id+'&p=1';}
      else{next.textContent='寫信畀 Candy ▸';next.href='mailbox.html';}
    }
    document.addEventListener('keydown',function(e){
      if(e.key==='ArrowLeft'&&p>1)location.href=prev.href;
      if(e.key==='ArrowRight')location.href=next.href;
    });
    // 預載下一頁
    if(p<comic.pages){var pre=new Image();pre.src='assets/comics/'+comic.id+'/p'+(p+1)+'.webp';}
  }
  // 投稿表
  var form=document.getElementById('mail-form');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var name=document.getElementById('f-name').value.trim();
      var email=document.getElementById('f-email').value.trim();
      var msg=document.getElementById('f-msg').value.trim();
      var consent=document.getElementById('f-consent').checked;
      var ok=true;
      function show(id,bad){document.getElementById(id).style.display=bad?'block':'none';if(bad)ok=false;}
      show('e-name',name.length<1);
      show('e-email',email!==''&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
      show('e-msg',msg.length<10);
      if(!ok)return;
      var cfg=window.CANDY_CONFIG||{};
      var done=function(text){
        form.style.display='none';
        var s=document.getElementById('form-success');
        s.textContent=text;s.style.display='block';
        s.scrollIntoView({behavior:'smooth'});
      };
      if(cfg.formEndpoint){
        fetch(cfg.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},
          body:JSON.stringify({name:name,email:email,message:msg,consentPublic:consent})})
          .then(function(r){if(!r.ok)throw new Error(r.status);
            done('收到你嘅信喇，多謝投稿！Candy 會揀合適嘅煩惱，用漫畫答你。');})
          .catch(function(){done('唔好意思，提交失敗，請稍後再試，或者直接電郵去 '+(cfg.contactEmail||'')+'。');});
      }else{
        var subject=encodeURIComponent('【Candy 信箱投稿】'+name+' 嘅 IT 煩惱');
        var body=encodeURIComponent('稱呼：'+name+'\n電郵：'+(email||'（冇填）')
          +'\n同意公開（匿名處理）：'+(consent?'同意':'唔同意')+'\n\nIT 煩惱：\n'+msg);
        location.href='mailto:'+(cfg.contactEmail||'')+'?subject='+subject+'&body='+body;
        done('已經幫你開好電郵草稿，撳「傳送」就完成投稿。多謝你寫信畀 Candy！');
      }
    });
  }
})();
