const products = [
    {
        name: 'Vape 5% - Orange',
        perc: 5,
        desc: 'Silná pomarančová chuť s vysokým obsahom nikotínu.'
    },
    {
        name: 'Vape 2% - Strawberry',
        perc: 2,
        desc: 'Jemná jahodová príchuť s miernym nikotínom.'
    },
    {
        name: 'Vape 1% - Kiwi Passion Fruit',
        perc: 1,
        desc: 'Exotická kombinácia kiwi a marakuje s nízkym nikotínom.'
    },
    {
        name: 'Vape 0% - Banana',
        perc: 0,
        desc: 'Sladká banánová chuť bez nikotínu.'
    },
    {
        name: 'Vape 0% - Strawberry',
        perc: 0,
        desc: 'Klasická jahodová príchuť bez nikotínu.'
    },
    {
        name: 'Vape 3% - Blueberry',
        perc: 3,
        desc: 'Osviežujúca čučoriedková chuť s jemným efektom.'
    },
];
const container = document.getElementsByClassName('products-container')[0];
const form = document.getElementsByTagName('form')[0];
const inputs = Array.from(form.getElementsByTagName('input'));
let cond, filtered;

displayProducts(products);

inputs.forEach(inp => {
    inp.addEventListener('change', handleFilter);
});

/*
form.addEventListener('change', () => {
    const selected = inputs
        .filter(inp => inp.checked)
        .map(inp => Number(inp.value));

    let filtered;
    console.log(selected);
    

    if (selected.length === 0) {
        filtered = products;
    } else {
        filtered = products.filter(p => selected.includes(p.perc));
    }

    displayProducts(filtered);
});
*/
function handleFilter() {
    const selected = inputs
        .filter(inp => inp.checked)
        .map(inp => Number(inp.value));

    let filtered;
    console.log(selected);
    

    if (selected.length === 0) {
        filtered = products;
    } else {
        filtered = products.filter(p => selected.includes(p.perc));
    }

    displayProducts(filtered);
}

function displayProducts(list) {
    container.innerHTML = '';

    list.forEach(p => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        const productName = document.createElement('h3');
        productName.classList.add('product-name');
        productName.innerText = p.name;
        const perc = document.createElement('p');
        perc.classList.add('product-percentage');
        perc.innerText = `${p.perc}% nikotínu`;
        const desc = document.createElement('p');
        desc.classList.add('product-description');
        desc.innerText = p.desc;
        container.appendChild(productCard);
        productCard.appendChild(productName);
        productCard.appendChild(perc);
        productCard.appendChild(desc);
    });
}



/*
let filtered = products.filter(checkNicotine);

function checkNicotine(perc) {
    return perc.value < 1;
}
*/

console.log(filtered);
/*
products.forEach(p => {
    displayProducts(p);
});
*/