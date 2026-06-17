const pages=document.querySelectorAll('.page');function show(id){pages.forEach(p=>p.classList.remove('active'));document.getElementById(id).classList.add('active')}setTimeout(()=>show('intro'),2000);startBtn.onclick=()=>show('giftPage');giftBox.onclick=()=>{giftBox.classList.add('open');setTimeout(()=>show('photoPage'),1200)};showLetter.onclick=()=>{show('letterPage');typeWriter()};const text=`hai...

udah lama aku ga denger kabar kamu, selamat ulang tahin yaa, semoga di umur yang baru ini kamu semakin bahagia, semakin kuat, dan semakin dekat dengan semua hal yang kamu impikan.

aku tau kita mungkin emang udah ga seperti dulu, tapi aku selalu tetap mendoakan yang terbaik buat kamu.

terimakasih Karena pernah hadir dan menjadi bagian dari hidupku.

jaga diri baik baik ya...`;function typeWriter(){let i=0;typedText.innerHTML='';let t=setInterval(()=>{typedText.innerHTML+=text.charAt(i++);if(i>=text.length)clearInterval(t)},30)}finishBtn.onclick=()=>show('endPage');