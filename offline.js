window.TopikOffline=(()=>{
  const supported='serviceWorker'in navigator&&window.isSecureContext&&location.protocol!=='file:';
  let worker=null,state='Đang kiểm tra bộ nhớ ngoại tuyến…',loading=false,done=false,smallReady=false;
  function update(){
    const node=document.getElementById('offline-state'),button=document.getElementById('offline-save');
    if(node)node.textContent=state;
    const mini=document.getElementById('offline-lite');
    if(mini){mini.disabled=!worker||loading||smallReady;mini.textContent=smallReady?'Đã tải gói gọn':'Tải gói gọn';}
    if(button){button.disabled=!worker||loading||done;button.textContent=loading?'Đang tải…':done?'Đã tải đủ':'Tải toàn bộ để học ngoại tuyến';}
  }
  function sync(action){
    if(!worker||loading)return;
    const channel=new MessageChannel();
    if(action!=='check'){loading=true;state='Đang lưu tài liệu. Giữ màn hình này mở.';update();}
    const timer=setTimeout(()=>{channel.port1.close();loading=false;state='Chưa tải xong. Hãy thử tiếp khi có mạng.';update();},300000);
    channel.port1.onmessage=event=>{
      const v=event.data;
      if(v.state!=='loading'){loading=false;clearTimeout(timer);channel.port1.close();}
      done=v.total>0&&v.done===v.total;
      smallReady=v.needed>0&&v.lite===v.needed;
      if(v.state==='error')state='Chưa đọc được bộ nhớ. Kiểm tra dung lượng trống.';
      else if(done)state='Đã lưu toàn bộ bài học, đề và âm thanh trên máy. Có thể học ngoại tuyến.';
      else{
        const status=smallReady?'Gói gọn đã sẵn sàng. ':'Gói gọn khoảng '+Math.ceil(v.small/1e6)+' MB. ';
        const hint=loading?'Giữ màn hình này mở.':v.quota?'Bộ nhớ trình duyệt đã đầy. Các tệp đã tải vẫn dùng được. Giải phóng dung lượng rồi tải tiếp.':action==='download'||action==='compact'&&!smallReady?'Một số tệp chưa tải được. Hãy thử lại khi có mạng.':'';
        state=status+'Đã lưu '+v.done+'/'+v.total+' tệp · bộ đầy đủ khoảng '+Math.ceil(v.bytes/1e6)+' MB. '+hint;
      }
      update();
    };
    worker.postMessage(action,[channel.port2]);
  }
  if(supported){
    navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(reg=>{
      worker=reg.active;sync('check');
    }).catch(()=>{state='Chưa cài được chế độ ngoại tuyến. Kiểm tra HTTPS và tải lại trang.';update();});
    navigator.serviceWorker.addEventListener('controllerchange',()=>{worker=navigator.serviceWorker.controller;sync('check');});
  }else state='Cần mở qua HTTPS hoặc localhost để tải ngoại tuyến. Có thể dùng các tệp đã giải nén trên máy tính.';
  document.addEventListener('click',e=>{if(e.target.closest('#offline-save'))sync('download');if(e.target.closest('#offline-lite'))sync('compact');});
  const panel=()=>`<section class="panel stack" id="offline"><h2>Học ngoại tuyến</h2>
    <p>Trong Safari, mở menu Chia sẻ, chọn Thêm vào Màn hình chính, rồi mở ứng dụng từ biểu tượng mới. Hãy tải tài liệu trong chính ứng dụng đó.</p>
    <p class="muted small">Gói gọn có bài học, bài luyện, trang đề và 10 đoạn ghi âm kỳ 64. Tải toàn bộ để thêm các bộ đề khác và trình đọc PDF.</p>
    <div class="notice" id="offline-state" role="status">${state}</div><button type="button" id="offline-lite" class="btn secondary" disabled>Tải gói gọn</button><button type="button" id="offline-save" class="btn soft" ${!worker||loading||done?'disabled':''}>${loading?'Đang tải…':done?'Đã tải đủ':'Tải toàn bộ để học ngoại tuyến'}</button>
    <p class="muted small">Bản ghi kỳ 64 và trang đề đã tải có thể dùng khi mất mạng. Liên kết ngoài cần mạng. Giọng tổng hợp phụ thuộc giọng Hàn đã cài. Hệ điều hành có thể dọn bộ nhớ khi thiếu dung lượng.</p></section>`;
  return {panel,update};
})();
