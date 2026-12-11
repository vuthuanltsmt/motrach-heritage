
/* =====================================
   DU LIEU DONG HO - GIA PHA MO TRACH
===================================== */

"use strict";

const tenNhom = {
    "tien-ngu-chi": "Tiền Ngũ Chi",
    "hau-ngu-chi": "Hậu Ngũ Chi",
    "bat-phai": "Bát Phái"
};

const giaPha = [

    // TIEN NGU CHI

    {
        ten: "Chi Nhất",
        nhom: "tien-ngu-chi"
    },

    {
        ten: "Chi Nhị – Vũ Tấn",
        nhom: "tien-ngu-chi",
        nhaTho: "Đôn Hiếu Đường",
        moTa: "Thông tin nhà thờ thuộc Chi Nhị.",
        nguon: "Tư liệu do người quản trị cung cấp, cần đối chiếu gia phả."
    },

    {
        ten: "Chi Tam",
        nhom: "tien-ngu-chi"
    },

    {
        ten: "Chi Tứ",
        nhom: "tien-ngu-chi"
    },

    {
        ten: "Chi Ngũ",
        nhom: "tien-ngu-chi"
    },

    // HAU NGU CHI
    // Ten muc tam thoi de bo sung tu lieu

    {
        ten: "Chi 1",
        nhom: "hau-ngu-chi"
    },

    {
        ten: "Chi 2",
        nhom: "hau-ngu-chi"
    },

    {
        ten: "Chi 3",
        nhom: "hau-ngu-chi"
    },

    {
        ten: "Chi 4",
        nhom: "hau-ngu-chi"
    },

    {
        ten: "Chi 5",
        nhom: "hau-ngu-chi"
    },

    // BAT PHAI
    // Khung danh muc can doi chieu gia pha

    {
        ten: "Phái Giáp",
        nhom: "bat-phai"
    },

    {
        ten: "Phái Ất",
        nhom: "bat-phai"
    },

    {
        ten: "Phái Bính",
        nhom: "bat-phai"
    },

    {
        ten: "Phái Đinh",
        nhom: "bat-phai",
        nhaTho: "Trường Xuân Hiên",
        moTa: "Thông tin tên nhà thờ Phái Đinh.",
        nguon: "Tư liệu do người quản trị cung cấp, cần đối chiếu gia phả."
    },

    {
        ten: "Phái Mậu",
        nhom: "bat-phai",
        nhaTho: "Diên Khánh",
        moTa: "Thông tin tên nhà thờ Phái Mậu.",
        nguon: "Tư liệu do người quản trị cung cấp, cần đối chiếu gia phả."
    },

    {
        ten: "Phái Kỷ",
        nhom: "bat-phai"
    },

    {
        ten: "Phái Canh",
        nhom: "bat-phai"
    },

    {
        ten: "Phái Tân",
        nhom: "bat-phai"
    }

];

/* LAY THANH PHAN GIAO DIEN */

const gpSearch = document.getElementById("gpSearch");
const gpFilter = document.getElementById("gpFilter");
const gpReset = document.getElementById("gpReset");
const gpList = document.getElementById("gpList");
const gpCount = document.getElementById("gpCount");

/* TIM KIEM KHONG DAU */

function gpNormalize(value) {

    return String(value || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/Đ/g, "D")
        .toLowerCase()
        .trim();

}

/* TAO PHAN TU HTML AN TOAN */

function gpElement(tag, className, content) {

    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (content !== undefined) {
        element.textContent = content;
    }

    return element;

}

/* TAO THE CHI PHAI */

function gpCreateCard(item) {

    const card = gpElement("article", "gp-card");

    card.appendChild(
        gpElement("div", "gp-card-icon", "🏛️")
    );

    card.appendChild(
        gpElement("span", "gp-tag", tenNhom[item.nhom])
    );

    card.appendChild(
        gpElement("h3", "", item.ten)
    );

    card.appendChild(
        gpElement(
            "p",
            "gp-hall",
            item.nhaTho || "Nhà thờ: đang cập nhật"
        )
    );

    card.appendChild(
        gpElement(
            "p",
            "",
            item.nhaTho
                ? "Thông tin cần đối chiếu tư liệu."
                : "Tư liệu đang được sưu tầm."
        )
    );

    const details = gpElement("details");

    details.appendChild(
        gpElement("summary", "", "Xem chi tiết →")
    );

    details.appendChild(
        gpElement(
            "p",
            "",
            item.moTa ||
            "Thông tin tên chi, phái, nhà thờ, lịch sử và gia phả đang được xác minh."
        )
    );

    details.appendChild(
        gpElement(
            "p",
            "gp-source",
            "Nguồn: " +
            (item.nguon || "Chưa có tư liệu xác minh.")
        )
    );

    card.appendChild(details);

    return card;

}

/* HIEN THI DANH SACH */

function gpRender() {

    const keyword = gpNormalize(gpSearch.value);
    const group = gpFilter.value;

    const results = giaPha.filter(item => {

        const content = gpNormalize([
            item.ten,
            item.nhaTho,
            item.moTa,
            tenNhom[item.nhom]
        ].join(" "));

        const matchKeyword = content.includes(keyword);

        const matchGroup =
            !group || item.nhom === group;

        return matchKeyword && matchGroup;

    });

    gpList.replaceChildren();

    gpCount.textContent =
        "Số mục hiển thị: " + results.length;

    if (!results.length) {

        gpList.appendChild(
            gpElement(
                "div",
                "gp-empty",
                "Không tìm thấy thông tin phù hợp."
            )
        );

        return;

    }

    results.forEach(item => {

        gpList.appendChild(gpCreateCard(item));

    });

}

/* SU KIEN TIM KIEM */

gpSearch.addEventListener("input", gpRender);

gpFilter.addEventListener("change", gpRender);

/* DAT LAI */

gpReset.addEventListener("click", function () {

    gpSearch.value = "";

    gpFilter.value = "";

    gpRender();

});

/* CAC NUT KHAM PHA CHI PHAI */

document.querySelectorAll("[data-group]")
    .forEach(button => {

        button.addEventListener("click", function () {

            gpSearch.value = "";

            gpFilter.value = button.dataset.group;

            gpRender();

            document.getElementById("danh-sach-gia-pha")
                .scrollIntoView({
                    behavior: "auto",
                    block: "start"
                });

        });

    });

/* KHOI TAO GIAO DIEN */

gpRender();
