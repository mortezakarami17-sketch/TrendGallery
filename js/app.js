"use strict";

document.addEventListener("DOMContentLoaded", function () {
    const cartCount = document.getElementById("cartCount");
    const toast = document.getElementById("toast");
    const searchToggle = document.getElementById("searchToggle");
    const searchPanel = document.getElementById("searchPanel");
    const searchInput = document.getElementById("searchInput");
    const productCards = Array.from(document.querySelectorAll(".product-card"));
    const noResults = document.getElementById("noResults");
    const mobileMenuButton = document.getElementById("mobileMenuButton");
    const mainNav = document.getElementById("mainNav");

    let cartItems = 0;
    let toastTimer;

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toast.classList.remove("show");
        }, 2300);
    }

    document.querySelectorAll(".add-button").forEach(function (button) {
        button.addEventListener("click", function () {
            cartItems += 1;
            cartCount.textContent = String(cartItems).replace(/\d/g, function (digit) {
                return "۰۱۲۳۴۵۶۷۸۹"[digit];
            });
            showToast("محصول به سبد خرید اضافه شد.");
        });
    });

    document.querySelectorAll(".favorite-button").forEach(function (button) {
        button.addEventListener("click", function () {
            button.classList.toggle("selected");
            button.textContent = button.classList.contains("selected") ? "♥" : "♡";
            showToast(button.classList.contains("selected")
                ? "به علاقه‌مندی‌ها اضافه شد."
                : "از علاقه‌مندی‌ها حذف شد.");
        });
    });

    searchToggle.addEventListener("click", function () {
        searchPanel.classList.toggle("open");
        if (searchPanel.classList.contains("open")) {
            searchInput.focus();
        } else {
            searchInput.value = "";
            filterProducts("");
        }
    });

    function filterProducts(query) {
        const normalized = query.trim().toLowerCase();
        let visibleCount = 0;

        productCards.forEach(function (card) {
            const searchable = (card.dataset.name + " " + card.dataset.category + " " + card.textContent).toLowerCase();
            const matches = searchable.includes(normalized);
            card.style.display = matches ? "" : "none";
            if (matches) visibleCount++;
        });

        noResults.hidden = visibleCount !== 0;
    }

    searchInput.addEventListener("input", function () {
        filterProducts(searchInput.value);
    });

    document.querySelectorAll(".category-card").forEach(function (button) {
        button.addEventListener("click", function () {
            const category = button.dataset.category;
            searchPanel.classList.add("open");
            searchInput.value = category;
            filterProducts(category);
            document.getElementById("products").scrollIntoView({ behavior: "smooth" });
        });
    });

    mobileMenuButton.addEventListener("click", function () {
        mainNav.classList.toggle("open");
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            mainNav.classList.remove("open");
        });
    });

    document.getElementById("cartButton").addEventListener("click", function () {
        showToast(cartItems > 0
            ? "تعداد محصولات سبد خرید: " + cartCount.textContent
            : "سبد خرید شما هنوز خالی است.");
    });

    document.querySelectorAll('a[href="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            event.preventDefault();
        });
    });
});
