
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
    ten: "Chi Nhất – Vũ Tùy",
    nhom: "tien-ngu-chi",
    nhaTho: "Truy Viễn Đường",
    moTa: "Cụ Vũ Tùy là con trưởng của cụ Vũ Bá Khiêm, khởi tổ Chi Nhất thuộc Tiền Ngũ Chi. Nhà thờ theo gia phả mang tên Truy Viễn Đường. Hiện trạng nhà thờ cần tiếp tục xác minh.",
    nguon: "Sự tích thế hệ họ Vũ làng Mộ Trạch – Vũ Huy Phú dịch và giới thiệu."
},

{
    ten: "Chi Nhị – Vũ Tấn",
    nhom: "tien-ngu-chi",
    nhaTho: "Đôn Hiếu Đường",
    moTa: "Cụ Vũ Tấn là con thứ của cụ Vũ Bá Khiêm, khởi tổ Chi Nhị thuộc Tiền Ngũ Chi. Theo gia phả, nhà thờ trước có tên Đức Nghiệp Đường, về sau có tên Đôn Hiếu Đường và Đôn Đức Đường.",
    nguon: "Sự tích thế hệ họ Vũ làng Mộ Trạch và tư liệu địa phương."
},


{
    ten: "Chi Tam – Vũ Hữu",
    nhom: "tien-ngu-chi",
    nhaTho: "Hiển Đức Đường",
    moTa: "Khởi tổ Chi Tam là cụ Vũ Hữu, con thứ ba của cụ Vũ Bá Khiêm.",
    nguon: "https://www.hovuvo.com/Default.aspx?NewsID=207&View=ViewNews"
},


{
    ten: "Chi Tứ – Vũ Tráng",
    nhom: "tien-ngu-chi",
    moTa: "Cụ Vũ Tráng là con thứ tư của cụ Vũ Bá Khiêm, khởi tổ Chi Tứ. Theo gia phả, một nhánh hậu duệ đã chuyển cư về vùng Thụy Anh, Thái Bình. Tên và hiện trạng nhà thờ đang được xác minh.",
    nguon: "Sự tích thế hệ họ Vũ làng Mộ Trạch – Vũ Huy Phú dịch và giới thiệu."
},


{
    ten: "Chi Ngũ – Vũ Phong",
    nhom: "tien-ngu-chi",
    nhaTho: "Lê Trạch Đường",
    moTa: "Khởi tổ Chi Ngũ là cụ Vũ Phong. Hậu Ngũ Chi được hình thành từ hậu duệ của chi này.",
    nguon: "https://www.hovuvo.com/Default.aspx?NewsID=207&View=ViewNews"
},




   
// HAU NGU CHI

{
    ten: "Chi Nhất – Vũ Tự Khoái",
    nhom: "hau-ngu-chi",
    nhaTho: "Vĩnh Viễn Đường",
    moTa: "Vũ Tự Khoái là con trưởng của cụ Vũ Quốc Sĩ, khởi tổ Chi Nhất Hậu Ngũ Chi.",
    nguon: "https://www.hovuvo.com/Default.aspx?NewsID=207&View=ViewNews"
},

{
    ten: "Chi Nhị – Vũ Bạt Tụy",
    nhom: "hau-ngu-chi",
    nhaTho: "Thế Khoa Đường",
    moTa: "Khởi tổ là Hoàng giáp Vũ Bạt Tụy. Chi họ nổi tiếng với ba thế hệ liên tiếp đỗ đại khoa.",
    nguon: "https://baohaiphong.vn/mot-chi-ho-vu-lang-mo-trach-hai-duong-3-doi-lien-tiep-co-nguoi-do-tien-si-385105.html"
},

{
    ten: "Chi Tam – Vũ Duy Chí",
    nhom: "hau-ngu-chi",
    nhaTho: "Quang Chấn Đường",
    moTa: "Khởi tổ là cụ Vũ Duy Chí, vị đại thần từng giữ chức Tham tụng thời Lê trung hưng.",
    nguon: "https://baohaiphong.vn/vi-te-tuong-khong-xuat-than-tu-khoa-bang-nhung-duoc-chua-trinh-trong-dung-412510.html"
},

{
    ten: "Chi Tứ – Vũ Phương Trượng",
    nhom: "hau-ngu-chi",
    nhaTho: "Vĩnh Bảo Đường",
    moTa: "Vũ Phương Trượng là con thứ tư của cụ Vũ Quốc Sĩ, khởi tổ Chi Tứ Hậu Ngũ Chi.",
    nguon: "https://www.hovuvo.com/Default.aspx?NewsID=207&View=ViewNews"
},

{
    ten: "Chi Ngũ – Vũ Cầu Hối",
    nhom: "hau-ngu-chi",
    nhaTho: "Nhuận Trạch Đường",
    moTa: "Khởi tổ là Tiến sĩ Vũ Cầu Hối, đỗ khoa thi năm 1659. Tên nhà thờ trước đây là Mạc Xá Đường.",
    nguon: "https://www.hovuvo.com/Default.aspx?NewsID=207&View=ViewNews"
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
    nhom: "bat-phai",
    nhaTho: "Tích Thiện Đường",
    moTa: "Tích Thiện Đường là tên nhà thờ Phái Kỷ thuộc hệ thống Bát Phái làng Mộ Trạch. Tư liệu về lịch sử hình thành, kiến trúc và gia phả đang được bổ sung.",
    nguon: "Tư liệu sưu tầm do người quản trị website cung cấp."
},

{
    ten: "Phái Canh",
    nhom: "bat-phai",
    nhaTho: "Lân Trạch Đường",
    moTa: "Lân Trạch Đường là tên nhà thờ Phái Canh thuộc hệ thống Bát Phái làng Mộ Trạch. Tư liệu về lịch sử hình thành, kiến trúc và gia phả đang được bổ sung.",
    nguon: "Tư liệu sưu tầm do người quản trị website cung cấp."
},

{
    ten: "Phái Tân",
    nhom: "bat-phai",
    nhaTho: "Phúc Khánh Đường",
    moTa: "Phúc Khánh Đường là tên nhà thờ Phái Tân thuộc hệ thống Bát Phái làng Mộ Trạch. Tư liệu về lịch sử hình thành, kiến trúc và gia phả đang được bổ sung.",
    nguon: "Tư liệu sưu tầm do người quản trị website cung cấp."
}


];

/* =====================================
   DANH MUC HINH ANH NHA THO HO
===================================== */

const gpImages = {

    "Truy Viễn Đường": "truy-vien-duong.jpg",

    "Đôn Hiếu Đường": "don-hieu-duong.jpg",

    "Hiển Đức Đường": "hien-duc-duong.jpg",

    "Lê Trạch Đường": "le-trach-duong.jpg",

    "Vĩnh Viễn Đường": "vinh-vien-duong.jpg",

    "Thế Khoa Đường": "the-khoa-duong.jpg",

    "Quang Chấn Đường": "quang-chan-duong.jpg",

    "Vĩnh Bảo Đường": "vinh-bao-duong.jpg",

    "Nhuận Trạch Đường": "nhuan-trach-duong.jpg",

    "Trường Xuân Hiên": "truong-xuan-hien.jpg",

    "Diên Khánh": "dien-khanh.jpg",

    "Tích Thiện Đường": "tich-thien-duong.jpg",

    "Lân Trạch Đường": "lan-trach-duong.jpg",

    "Phúc Khánh Đường": "phuc-khanh-duong.jpg"

};

/* =====================================
   DANH NHAN LIEN QUAN DEN NHA THO
===================================== */

const gpRelatedPeople = {

    "Thế Khoa Đường": [
        "Vũ Bạt Tụy",
        "Vũ Duy Đoán",
        "Vũ Duy Khuông"
    ],

    "Hiển Đức Đường": [
        "Vũ Hữu"
    ]

};

/* LAY THANH PHAN GIAO DIEN */

/* =====================================
   VI TRI CAC NHA THO HO MO TRACH
===================================== */
 
/* =====================================
   VI TRI CAC NHA THO HO MO TRACH
   Nguon: Google My Maps - KMZ
===================================== */

const gpLocations = {

    // TIEN NGU CHI

    "Truy Viễn Đường": null,

    "Đôn Hiếu Đường": null,

    "Hiển Đức Đường": null,

    "Lê Trạch Đường": null,


    // HAU NGU CHI

    "Vĩnh Viễn Đường": {
        lat: 20.8646623,
        lng: 106.1689843
    },

    "Thế Khoa Đường": {
        lat: 20.8640726,
        lng: 106.1708112
    },

    "Quang Chấn Đường": {
        lat: 20.8652537,
        lng: 106.1708328
    },

    "Vĩnh Bảo Đường": {
        lat: 20.8650008,
        lng: 106.1723639
    },

    "Nhuận Trạch Đường": {
        lat: 20.8779354,
        lng: 106.1708516
    },


    // BAT PHAI

    "Trường Xuân Hiên": null,

    "Diên Khánh": null,

    "Tích Thiện Đường": null,

    "Lân Trạch Đường": null,

    "Phúc Khánh Đường": null

};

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

    
/* HIEN THI ANH NHA THO */

const photoName = gpImages[item.nhaTho];

const fallback = gpElement(
    "div",
    "gp-card-icon",
    "🏛️"
);

if (photoName) {

    const photo = document.createElement("img");

    photo.className = "gp-card-photo";

    photo.alt = "Nhà thờ " + item.nhaTho;

   photo.loading = "eager";

    photo.decoding = "async";

/* BAM VAO ANH DE MO ALBUM */

photo.title = "Bấm để xem album ảnh";

photo.tabIndex = 0;

photo.setAttribute("role", "button");

photo.setAttribute(
    "aria-label",
    "Xem album ảnh " + item.nhaTho
);

photo.addEventListener("click", function () {

    gpOpenAlbum(item);

});

photo.addEventListener("keydown", function (event) {

    if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();

        gpOpenAlbum(item);

    }

});

    photo.hidden = true;

    photo.addEventListener("load", function () {

        fallback.hidden = true;

        photo.hidden = false;

        card.classList.add("gp-has-photo");

    });

    photo.addEventListener("error", function () {

        photo.remove();

        fallback.hidden = false;

    });

    card.appendChild(photo);

    card.appendChild(fallback);

    photo.src = "../images/gia-pha/" + photoName;

} else {

    card.appendChild(fallback);

}

/* KET THUC HIEN THI ANH */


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

  
const source = gpElement("p", "gp-source");

source.textContent = "Nguồn: ";

if (item.nguon && /^https?:\/\//i.test(item.nguon)) {

    const link = gpElement(
        "a",
        "gp-source-link",
        "Xem tài liệu tham khảo ↗"
    );

    link.href = item.nguon;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    source.appendChild(link);

} else {

    source.appendChild(
        document.createTextNode(
            item.nguon || "Chưa có tư liệu xác minh."
        )
    );

}

details.appendChild(source);


    card.appendChild(details);

/* =====================================
   LIEN KET BAN DO NHA THO
===================================== */

if (item.nhaTho) {

    const mapActions = gpElement(
        "div",
        "gp-map-actions"
    );

    // BAN DO DI SAN TONG THE

    const mapLink = gpElement(
        "a",
        "gp-map-button",
        "🗺️ Bản đồ di sản"
    );

    mapLink.href = "map.html";

    mapActions.appendChild(mapLink);

    // KIEM TRA TOA DO NHA THO

    const location = gpLocations[item.nhaTho];

    if (location && 
        Number.isFinite(location.lat) &&
        Number.isFinite(location.lng) &&
        Math.abs(location.lat) <= 90 &&
        Math.abs(location.lng) <= 180) {

        const directionLink = gpElement(
            "a",
            "gp-map-button gp-direction-button",
            "📍 Chỉ đường đến nhà thờ"
        );

        directionLink.href =
            "https://www.google.com/maps/dir/?api=1&destination=" +
            encodeURIComponent(
                location.lat + "," + location.lng
            );

        directionLink.target = "_blank";

        directionLink.rel = "noopener noreferrer";

        mapActions.appendChild(directionLink);

    }

    card.appendChild(mapActions);

}

/* KET THUC LIEN KET BAN DO */

/* HIEN THI DANH NHAN LIEN QUAN */

const relatedPeople =
    gpRelatedPeople[item.nhaTho] || [];

if (relatedPeople.length > 0) {

    const relatedBox = gpElement(
        "div",
        "gp-related-people"
    );

    relatedBox.appendChild(
        gpElement(
            "h4",
            "gp-related-title",
            "🎓 Danh nhân liên quan"
        )
    );

    relatedPeople.forEach(name => {

        const link = gpElement(
            "a",
            "gp-related-link",
            name + " →"
        );

        link.href =
            "danh-nhan.html?q=" +
            encodeURIComponent(name);

        relatedBox.appendChild(link);

    });

    card.appendChild(relatedBox);

}

/* KET THUC DANH NHAN LIEN QUAN */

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

/* =====================================
   TAO SO DO TUONG TAC GIA PHA
===================================== */

function gpRenderTree() {

    const tree = document.getElementById("gpTree");

    if (!tree) return;

    tree.replaceChildren();

    const groups = [
        "tien-ngu-chi",
        "hau-ngu-chi",
        "bat-phai"
    ];

    groups.forEach(group => {

        const column = gpElement(
            "div",
            "gp-tree-column"
        );

        const heading = gpElement(
            "h3",
            "gp-tree-heading",
            tenNhom[group].toUpperCase()
        );

        column.appendChild(heading);

        const members = giaPha.filter(
            item => item.nhom === group
        );

        members.forEach(item => {

            const node = gpElement(
                "button",
                "gp-tree-node"
            );

            node.type = "button";

            node.appendChild(
                gpElement(
                    "span",
                    "gp-tree-name",
                    item.ten
                )
            );

            node.appendChild(
                gpElement(
                    "span",
                    item.nhaTho
                        ? "gp-tree-hall"
                        : "gp-tree-pending",
                    item.nhaTho || "Đang cập nhật"
                )
            );

            node.addEventListener(
                "click",
                function () {

                    document.querySelectorAll(
                        ".gp-tree-node"
                    ).forEach(button => {

                        button.classList.remove(
                            "active"
                        );

                    });

                    node.classList.add("active");

                    gpSearch.value = item.ten;

                    gpFilter.value = item.nhom;

                    gpRender();

                    const directory =
                        document.getElementById(
                            "danh-sach-gia-pha"
                        );

                    if (directory) {

                        directory.scrollIntoView({
                            behavior: "auto",
                            block: "start"
                        });

                    }

                    const details =
                        gpList.querySelector(
                            "details"
                        );

                    if (details) {
                        details.open = true;
                    }

                }
            );

            column.appendChild(node);

        });

        tree.appendChild(column);

    });

}

/* KHOI TAO SO DO */

gpRenderTree();

/* XOA TRANG THAI CHON KHI DAT LAI */

gpReset.addEventListener("click", function () {

    document.querySelectorAll(
        ".gp-tree-node"
    ).forEach(node => {

        node.classList.remove("active");

    });

});

/* =====================================
   QUAN LY ALBUM ANH NHA THO
===================================== */

/*
   SO LUONG ANH THUC TE CUA MOI NHA THO

   Chi tang so luong khi da bo sung anh.
*/

const gpAlbumCounts = {

    "Quang Chấn Đường": 1

};

/* LAY CAC THANH PHAN ALBUM */

const gpLightbox =
    document.getElementById("gpLightbox");

const gpLightboxTitle =
    document.getElementById("gpLightboxTitle");

const gpLightboxSubtitle =
    document.getElementById("gpLightboxSubtitle");

const gpLightboxImage =
    document.getElementById("gpLightboxImage");

const gpLightboxCounter =
    document.getElementById("gpLightboxCounter");

const gpThumbnails =
    document.getElementById("gpThumbnails");

const gpPrev =
    document.getElementById("gpPrev");

const gpNext =
    document.getElementById("gpNext");

const gpLightboxClose =
    document.getElementById("gpLightboxClose");

/* TRANG THAI ALBUM */

let gpCurrentAlbum = [];

let gpCurrentIndex = 0;

/* TAO DANH SACH ANH */

function gpGetAlbum(item) {

    const mainPhoto = gpImages[item.nhaTho];

    if (!mainPhoto) return [];

    const count =
        gpAlbumCounts[item.nhaTho] || 1;

    const album = [
        "../images/gia-pha/" + mainPhoto
    ];

    for (let i = 2; i <= count; i++) {

        const fileName = mainPhoto.replace(
            /\.jpg$/i,
            "-" + i + ".jpg"
        );

        album.push(
            "../images/gia-pha/" + fileName
        );

    }

    return album;

}

/* HIEN THI ANH DANG CHON */

function gpShowAlbumImage(index) {

    if (!gpCurrentAlbum.length) return;

    gpCurrentIndex = Math.max(
        0,
        Math.min(
            index,
            gpCurrentAlbum.length - 1
        )
    );

    gpLightboxImage.src =
        gpCurrentAlbum[gpCurrentIndex];

    gpLightboxImage.alt =
        gpLightboxTitle.textContent +
        " - Ảnh " + (gpCurrentIndex + 1);

    gpLightboxCounter.textContent =
        "Ảnh " + (gpCurrentIndex + 1) +
        " / " + gpCurrentAlbum.length;

    gpPrev.disabled =
        gpCurrentIndex === 0;

    gpNext.disabled =
        gpCurrentIndex ===
        gpCurrentAlbum.length - 1;

    gpThumbnails.querySelectorAll(".gp-thumb")
        .forEach((thumb, i) => {

            thumb.classList.toggle(
                "active",
                i === gpCurrentIndex
            );

        });

}

/* MO ALBUM */

function gpOpenAlbum(item) {

    gpCurrentAlbum = gpGetAlbum(item);

    if (!gpCurrentAlbum.length) return;

    gpLightboxTitle.textContent =
        item.nhaTho;

    gpLightboxSubtitle.textContent =
        tenNhom[item.nhom] +
        " – " + item.ten;

    gpThumbnails.replaceChildren();

    gpCurrentAlbum.forEach((url, i) => {

        const thumb =
            document.createElement("button");

        thumb.type = "button";

        thumb.className = "gp-thumb";

        thumb.setAttribute(
            "aria-label",
            "Xem ảnh " + (i + 1)
        );

        const image =
            document.createElement("img");

        image.src = url;

        image.alt = "Ảnh " + (i + 1);

        thumb.appendChild(image);

        thumb.addEventListener(
            "click",
            function () {

                gpShowAlbumImage(i);

            }
        );

        gpThumbnails.appendChild(thumb);

    });

    gpShowAlbumImage(0);

    if (!gpLightbox.open) {

        gpLightbox.showModal();

    }

}

/* CHUYEN ANH */

gpPrev.addEventListener("click", function () {

    gpShowAlbumImage(gpCurrentIndex - 1);

});

gpNext.addEventListener("click", function () {

    gpShowAlbumImage(gpCurrentIndex + 1);

});

/* DONG ALBUM */

gpLightboxClose.addEventListener(
    "click",
    function () {

        gpLightbox.close();

    }
);

/* DIEU KHIEN BANG BAN PHIM */

gpLightbox.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "ArrowLeft") {

            gpShowAlbumImage(
                gpCurrentIndex - 1
            );

        }

        if (event.key === "ArrowRight") {

            gpShowAlbumImage(
                gpCurrentIndex + 1
            );

        }

    }
);

/* BAM BEN NGOAI DE DONG */

gpLightbox.addEventListener(
    "click",
    function (event) {

        if (event.target !== gpLightbox) return;

        const rect =
            gpLightbox.getBoundingClientRect();

        if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
        ) {

            gpLightbox.close();

        }

    }
);

/* TIM KIEM GIA PHA TU LIEN KET */

(function () {

    const params = new URLSearchParams(
        window.location.search
    );

    const keyword = params.get("q");

    if (keyword) {

        gpSearch.value = keyword;

        gpFilter.value = "";

        gpRender();

        const section = document.getElementById(
            "danh-sach-gia-pha"
        );

        if (section) {
            section.scrollIntoView({
                behavior: "auto",
                block: "start"
            });
        }

    }

})();
