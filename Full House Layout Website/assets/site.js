//1. Bật/ tắt menu trên mobile
document.addEventListener('DOMContentLoaded',()=>{
    const toggle=document.querySelector('.menu-toggle');
    const menu=document.querySelector('.mobile-menu');
    if(toggle&&menu) {
        toggle.addEventListener('click', ()=> {
            menu.classList.toggle('show');
        });
    }
//Đóng mở danh sách câu hỏi thường gặp (FAQ)
document.querySelectorAll('.faq-q').forEach(b=>{
    b.addEventListener('click',()=> {
    b.parentElement.classList.toggle('open');
        });
    });

//Tìm kiếm và lọc danh mục sản phẩm
const search=document.querySelector('#product-search');
const filters=[...document.querySelectorAll('.filter-btn')];
const cards=[...document.querySelectorAll('[product-card]')];
let category='all';

function apply() {
    const q=(search?.value||'').toLowerCase();
    let shown=0;
    
    cards.forEach(c=>{
        let ok=(category==='all'||c.dataset.category===category)&&c.innerText.toLowerCase().includes(q);c.style.display=ok?'':'none';if(ok)shown++});
    let e=document.querySelector('.empty-state');
    if(e)e.style.display=shown?'none':'block'}
    
filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(x=>x.classList.remove('active'));
        b.classList.add('active');
        category=b.dataset.filter;
        apply()}));
    if(search)search.addEventListener('input',apply);

//Xử lý gửi form báo giá
    const form=document.querySelector('#quote-form');
    if(form) {
        form.addEventListener('submit',e=>{
            e.preventDefault();
            const msg=document.querySelector('#quote-success');
            if(msg){
                form.style.display='none';
                msg.style.display='block'}
            });
        }

//Tự động chọn danh mục khi bấm nút yêu cầu báo giá từ sản phẩm
document.querySelectorAll('[data-prefill]').forEach(b=> {
    b.addEventListener('click',()=>{
        let sel=document.querySelector('#quote-category');
        if(sel) {
            sel.value=b.dataset.prefill;
        }
    });
});
});