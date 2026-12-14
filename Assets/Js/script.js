
const main = Answer.getid("#sec");
const dialog = Answer.getid("#dialog");
let products2 = [];

async function load() {
    try {
        const file = await fetch('./Assets/Json/products.json');
        if (!file.ok) throw new Error('توجد مشكلة في أستدعاء البيانات');
        const data = await file.json();
        data.forEach((product) => {
            let grid = Answer.build('section');
            let grid2 = Answer.build('section');
            let grid3 = Answer.build('section');
            let img = Answer.build('img');
            img.className = 'img';
            img.src = product.img;
            img.alt = product.name;
            img.loading = 'lazy';
            img.decoding = 'async';
            let name = Answer.build("span");
            name.className = 'name';
            name.textContent = product.name;
            let info = Answer.build('p');
            info.className = 'info';
            info.textContent = product.info;
            let price = Answer.build('span');
            price.className = 'price';
            price.textContent = product.price + ' ج.م';
            let add = Answer.build('button');
            add.className = 'add';
            add.textContent = 'أضف إلي السلة';
            grid3.append(name, info, price, add);
            grid2.append(img, grid3);
            grid.appendChild(grid2);
            main.appendChild(grid);
            img.addEventListener('click' , () => {
                dialog.innerHTML = "";
                let copy = grid.cloneNode(true);
                copy.style.transform += " scale(150%)";
                dialog.appendChild(copy);
                dialog.classList.add('on');
            });
            add.addEventListener('click', () => {
                Swal.fire('تمت للعملية ب نجاح', `تمت أضافة ${product.name} ب سعر ${product.price} ج.م إلي السلة`, 'success')
                let n = product.name + ' ب سعر : ' + product.price + ' ج.م';
                products2.push(n);
                Answer.getid('buy').textContent = 'شراء عدد ' + products2.length + ' منتجات';
            });
        });
    } catch(error) {
        Swal.fire('خطا', error.message, 'error');
    }
}

load();

const search = Answer.getid("#search");
const sec = Answer.getid("#sec");

search.addEventListener("input", () => {
    let value = search.value.trim().toLowerCase();
    let cards = sec.querySelectorAll(":scope > section");

    cards.forEach((card) => {
        let name = card.querySelector(".name").textContent;
        if (name.includes(value)) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
});

Answer.getid('buy').addEventListener('click', () => {
    if (products2.length == 0) {
        Swal.fire('السلة فارغة', 'اضف شئ إلي السلة الآن', 'info')
        return
    }
    let item = "السلام عليكم \nأريد شراء بعض الأشياء:\n" + products2.join("\n");
    window.open(`https://wa.me/Joker.015?text=${encodeURIComponent(item)}`)
});

dialog.addEventListener('click', (e) => {
    if (e.target.id == "dialog") {
        e.target.classList.remove("on");
    }
});
