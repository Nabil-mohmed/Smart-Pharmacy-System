/**
 * Smart Pharmacy Management System
 */


/* Outline 1: Objects & Classes */

class Medicine {

    constructor(name, price, stock) {

        this.id = Date.now();

        this.name = name;

        this.price = parseFloat(price);

        this.stock = parseInt(stock);

    }

}


/* Outline 2: Arrays & Array Methods */

let inventory = [];

let activityLog = [];


/* Outline 7: Cookies */

function setCookie(name, value, days) {

    const date = new Date();

    date.setTime(
        date.getTime() +
        (days * 24 * 60 * 60 * 1000)
    );

    document.cookie =
        `${name}=${value};expires=${date.toUTCString()};path=/`;

}


function getCookie(name) {

    const value = `; ${document.cookie}`;

    const parts = value.split(`; ${name}=`);

    if (parts.length === 2) {

        return parts.pop().split(';').shift();

    }

}


/* Outline 5: Functions */

const updateStats = () => {

    const total = inventory.reduce(

        (sum, item) =>
            sum + (item.price * item.stock),

        0

    );

    document.getElementById('total-value').innerText =
        total.toFixed(2);

    document.getElementById('total-count').innerText =
        inventory.length;

};


/* Outline 9: Error Handling */

function saveData() {

    try {

        /* Outline 6: localStorage */

        localStorage.setItem(
            'pharmacyData',
            JSON.stringify(inventory)
        );

        localStorage.setItem(
            'activityLog',
            JSON.stringify(activityLog)
        );

    }

    catch (error) {

        console.error(error);

        alert("حدث خطأ أثناء حفظ البيانات");

    }

}


/* Feature: Activity Log */

function addLog(message) {

    const time = new Date().toLocaleString();

    activityLog.push({

        message,
        time

    });

}


/* Outline 3: DOM Manipulation */

function renderInventory(data = inventory) {

    const list =
        document.getElementById('med-list');

    list.innerHTML = '';

    data.forEach(item => {

        const row =
            document.createElement('tr');

        row.innerHTML = `

        <td>${item.name}</td>

        <td>$${item.price}</td>

        <td>

            ${item.stock}

            ${item.stock < 5
                ?
                '<span class="low-stock">⚠ مخزون منخفض</span>'
                :
                ''
            }

        </td>

        <td>

            <button
            class="edit-btn"
            data-id="${item.id}">
            تعديل
            </button>

            <button
            class="sell-btn"
            data-id="${item.id}">
            بيع
            </button>

            <button
            class="delete-btn"
            data-id="${item.id}">
            حذف
            </button>

        </td>

        `;

        list.appendChild(row);

    });


    document
        .querySelectorAll('.delete-btn')
        .forEach(btn => {

            btn.addEventListener(

                'click',

                e => deleteItem(
                    parseInt(e.target.dataset.id)
                )

            );

        });


    document
        .querySelectorAll('.edit-btn')
        .forEach(btn => {

            btn.addEventListener(

                'click',

                e => editMedicine(
                    parseInt(e.target.dataset.id)
                )

            );

        });


    document
        .querySelectorAll('.sell-btn')
        .forEach(btn => {

            btn.addEventListener(

                'click',

                e => sellMedicine(
                    parseInt(e.target.dataset.id)
                )

            );

        });


    updateStats();

}


/* Outline 4: Event Listeners */

document
    .getElementById('add-btn')
    .addEventListener('click', () => {

        try {

            const nameInput =
                document.getElementById('med-name');

            const priceInput =
                document.getElementById('med-price');

            const stockInput =
                document.getElementById('med-stock');

            const errorDisplay =
                document.getElementById('error-display');

            const successMsg =
                document.getElementById('success-msg');


            errorDisplay.innerText = '';
            successMsg.innerText = '';


            /* Outline 8: Validation */

            if (

                nameInput.value.trim() === '' ||

                isNaN(priceInput.value) ||

                priceInput.value <= 0 ||

                stockInput.value < 0

            ) {

                errorDisplay.innerText =
                    "يرجى إدخال بيانات صحيحة";

                return;

            }


            const exists =
                inventory.find(

                    item =>

                        item.name.toLowerCase()
                        ===
                        nameInput.value.toLowerCase()

                );


            if (exists) {

                errorDisplay.innerText =
                    "الدواء موجود مسبقاً";

                return;

            }


            const newMed =
                new Medicine(

                    nameInput.value,

                    priceInput.value,

                    stockInput.value

                );


            inventory.push(newMed);

            addLog(`تم إضافة ${newMed.name}`);

            saveData();

            renderInventory();


            successMsg.innerText =
                "تمت إضافة الدواء بنجاح";


            nameInput.value = '';
            priceInput.value = '';
            stockInput.value = '';

        }

        catch (error) {

            console.error(error);

            alert("حدث خطأ أثناء الإضافة");

        }

    });


/* Theme Toggle */

document
    .getElementById('theme-toggle')
    .addEventListener('click', () => {

        document.body.classList.toggle('dark-mode');

        const currentTheme =
            document.body.classList.contains('dark-mode')
                ? 'dark'
                : 'light';

        setCookie(
            'theme',
            currentTheme,
            30
        );

    });


/* Search */

document
    .getElementById('search-input')
    .addEventListener('input', e => {

        const searchTerm =
            e.target.value.toLowerCase();

        const filtered =
            inventory.filter(

                item =>

                    item.name
                        .toLowerCase()
                        .includes(searchTerm)

            );

        renderInventory(filtered);

    });


/* Sort */

document
    .getElementById('sort-select')
    .addEventListener('change', e => {

        const type = e.target.value;

        if (type === 'name') {

            inventory.sort(

                (a, b) =>

                    a.name.localeCompare(b.name)

            );

        }

        if (type === 'price') {

            inventory.sort(
                (a, b) => a.price - b.price
            );

        }

        if (type === 'stock') {

            inventory.sort(
                (a, b) => a.stock - b.stock
            );

        }

        renderInventory();

    });


/* Delete */

function deleteItem(id) {

    if (confirm("هل أنت متأكد من الحذف؟")) {

        const med =
            inventory.find(
                item => item.id === id
            );

        addLog(`تم حذف ${med.name}`);

        inventory =
            inventory.filter(
                item => item.id !== id
            );

        saveData();

        renderInventory();

    }

}


/* Edit */

function editMedicine(id) {

    const med =
        inventory.find(
            item => item.id === id
        );

    if (!med) return;

    const newPrice =
        prompt(
            "أدخل السعر الجديد",
            med.price
        );

    const newStock =
        prompt(
            "أدخل الكمية الجديدة",
            med.stock
        );

    if (

        newPrice <= 0 ||

        newStock < 0

    ) {

        alert("بيانات غير صحيحة");

        return;

    }

    med.price =
        parseFloat(newPrice);

    med.stock =
        parseInt(newStock);

    addLog(`تم تعديل ${med.name}`);

    saveData();

    renderInventory();

    document.getElementById(
        'success-msg'
    ).innerText =
        "تم تعديل الدواء";

}


/* Sell Medicine */

function sellMedicine(id) {

    const med =
        inventory.find(
            item => item.id === id
        );

    if (!med) return;

    if (med.stock <= 0) {

        alert("الدواء غير متوفر");

        return;

    }

    med.stock--;

    addLog(`تم بيع ${med.name}`);

    saveData();

    renderInventory();

    document.getElementById(
        'success-msg'
    ).innerText =
        "تم بيع الدواء";

}


/* Load Data */

window.onload = () => {

    const savedData =
        localStorage.getItem('pharmacyData');

    if (savedData) {

        inventory =
            JSON.parse(savedData);

    }


    const savedLog =
        localStorage.getItem('activityLog');

    if (savedLog) {

        activityLog =
            JSON.parse(savedLog);

    }


    let user =
        getCookie('username');


    if (!user) {

        user =
            prompt(
                "أدخل اسمك"
            ) || "Doctor";

        setCookie(
            'username',
            user,
            7
        );

    }


    document.getElementById(
        'welcome-msg'
    ).innerText =
        `مرحباً دكتور ${user}`;


    const savedTheme =
        getCookie('theme');

    if (savedTheme === 'dark') {

        document.body
            .classList
            .add('dark-mode');

    }


    renderInventory();

};