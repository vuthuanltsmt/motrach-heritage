
/* =====================================
   THU VIEN DI SAN SO MO TRACH
   VERSION 1.0
===================================== */

"use strict";

/* PHAN LOAI TU LIEU */

const tvGroups = [

    {
        id: "sach",
        ten: "Sách – Ấn phẩm",
        icon: "📚"
    },

    {
        id: "gia-pha",
        ten: "Gia phả – Tộc phả",
        icon: "🌳"
    },

    {
        id: "van-bia",
        ten: "Văn bia – Hán Nôm",
        icon: "📜"
    },

    {
        id: "hinh-anh",
        ten: "Kho ảnh tư liệu",
        icon: "🖼️"
    },

    {
        id: "video",
        ten: "Video – Phim tư liệu",
        icon: "🎬"
    },

    {
        id: "ban-do",
        ten: "Bản đồ – Tư liệu số",
        icon: "🗺️"
    },

    {
        id: "nghien-cuu",
        ten: "Bài viết – Nghiên cứu",
        icon: "📖"
    },

    {
        id: "quy-hiem",
        ten: "Tư liệu quý hiếm",
        icon: "🏺"
    }

];

/* =====================================
   DANH MUC TAI LIEU
===================================== */

const tvDocuments = [

    {
        ten: "Sự tích thế hệ họ Vũ làng Mộ Trạch",
        nhom: "gia-pha",
        loai: "web",
        tacGia: "Vũ Huy Phú dịch và giới thiệu",

        moTa:
            "Tư liệu tham khảo về các thế hệ họ Vũ, Tiền Ngũ Chi, Hậu Ngũ Chi và Bát Phái.",

        url:
            "https://www.hovuvo.com/Default.aspx?NewsID=207&View=ViewNews",

        nguon: "Trang thông tin dòng họ Vũ – Võ."
    },

    {
        ten: "Danh nhân khoa bảng Mộ Trạch",
        nhom: "nghien-cuu",
        loai: "web",

        tacGia: "Di sản Mộ Trạch",

        moTa:
            "Tra cứu tiểu sử và các hồ sơ danh nhân khoa bảng đang được sưu tầm, đối chiếu.",

        url: "danh-nhan.html",

        nguon: "Chuyên mục Danh nhân – Khoa bảng."
    },

    {
        ten: "Hệ thống dòng họ – Gia phả Mộ Trạch",
        nhom: "gia-pha",
        loai: "web",

        tacGia: "Di sản Mộ Trạch",

        moTa:
            "Tra cứu sơ đồ chi, phái, nhà thờ họ, hình ảnh và vị trí di sản.",

        url: "gia-pha.html",

        nguon: "Chuyên mục Dòng họ – Gia phả."
    },

    {
        ten: "Mộ Trạch – Hành trình về miền đất khoa bảng",
        nhom: "ban-do",
        loai: "map",

        tacGia: "Di sản Mộ Trạch",

        moTa:
            "Bản đồ số giới thiệu hệ thống di tích và các địa điểm văn hóa làng Mộ Trạch.",

        url: "map.html",

        nguon: "Bản đồ di sản Mộ Trạch."
    },

    {
        ten: "Văn hóa và lễ hội truyền thống Mộ Trạch",
        nhom: "nghien-cuu",
        loai: "web",

        tacGia: "Di sản Mộ Trạch",

        moTa:
            "Tư liệu về lễ hội, tín ngưỡng, phong tục và truyền thống hiếu học.",

        url: "van-hoa.html",

        nguon: "Chuyên mục Văn hóa – Lễ hội."
    },

    {
        ten: "Ảnh tư liệu Quang Chấn Đường",
        nhom: "hinh-anh",
        loai: "image",

        tacGia: "Tư liệu do quản trị viên cung cấp",

        moTa:
            "Hình ảnh nhà thờ Chi Tam thuộc Hậu Ngũ Chi.",

        bia:
            "../images/gia-pha/quang-chan-duong.jpg",

        url:
            "../images/gia-pha/quang-chan-duong.jpg",

        nguon: "Kho ảnh Di sản Mộ Trạch."
    },

    {
        ten: "Kênh video tư liệu Mộ Trạch",
        nhom: "video",
        loai: "web",

        moTa:
            "Truy cập kênh YouTube để xem các video được đăng tải.",

        url: "https://www.youtube.com/@vuthuanlts",

        nguon: "Kênh YouTube được liên kết trên website."
    },

    {
        ten: "Kho sách về lịch sử và văn hóa Mộ Trạch",
        nhom: "sach",
        loai: "pdf",

        moTa:
            "Sưu tầm sách và các ấn phẩm nghiên cứu về quê hương Mộ Trạch.",

        nguon: "Đang sưu tầm tài liệu được phép công bố."
    },

    {
        ten: "Kho văn bia và tư liệu Hán Nôm",
        nhom: "van-bia",
        loai: "pdf",

        moTa:
            "Sưu tầm văn bia, hoành phi, câu đối và tư liệu Hán Nôm.",

        nguon: "Đang cập nhật."
    },

    {
        ten: "Kho tư liệu cổ và hiện vật quý",
        nhom: "quy-hiem",
        loai: "image",

        moTa:
            "Sưu tầm tư liệu, hình ảnh hiện vật có giá trị lịch sử và văn hóa.",

        nguon: "Đang cập nhật."
    }

];

/* LAY THANH PHAN GIAO DIEN */

const tvCategories =
    document.getElementById("tvCategories");

const tvList =
    document.getElementById("tvList");

const tvSearch =
    document.getElementById("tvSearch");

const tvFilter =
    document.getElementById("tvFilter");

const tvType =
    document.getElementById("tvType");

const tvReset =
    document.getElementById("tvReset");

const tvCount =
    document.getElementById("tvCount");

const tvViewer =
    document.getElementById("tvViewer");

const tvViewerTitle =
    document.getElementById("tvViewerTitle");

const tvViewerContent =
    document.getElementById("tvViewerContent");

const tvOpenOriginal =
    document.getElementById("tvOpenOriginal");

/* TAO PHAN TU HTML */

function tvElement(tag, className, content) {

    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (content !== undefined) {
        element.textContent = content;
    }

    return element;

}

/* TIM KIEM KHONG DAU */

function tvNormalize(value) {

    return String(value || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/Đ/g, "D")
        .toLowerCase()
        .trim();

}

/* TEN DINH DANG */

const tvTypeNames = {

    pdf: "PDF",
    image: "Hình ảnh",
    video: "Video",
    map: "Bản đồ",
    web: "Trang web"

};

/* KIEM TRA LIEN KET */

function tvSafeUrl(value) {

    if (!value) return null;

    try {

        const url = new URL(
            value,
            window.location.href
        );

        if (
            url.protocol === "https:" ||
            url.protocol === "http:" ||
            (
                url.protocol === "file:" &&
                window.location.protocol === "file:"
            )
        ) {

            return url.href;

        }

    } catch (error) {

        return null;

    }

    return null;

}

/* THONG KE THU VIEN */

function tvRenderStats() {

    document.getElementById("tvTotal")
        .textContent = tvDocuments.length;

    document.getElementById("tvGroupCount")
        .textContent = tvGroups.length;

    document.getElementById("tvAvailable")
        .textContent = tvDocuments.filter(
            item => tvSafeUrl(item.url)
        ).length;

}

/* HIEN THI CAC NHOM */

function tvRenderCategories() {

    tvCategories.replaceChildren();

    tvGroups.forEach(group => {

        const card = tvElement(
            "article",
            "tv-category"
        );

        card.appendChild(
            tvElement("div", "tv-icon", group.icon)
        );

        card.appendChild(
            tvElement("h3", "", group.ten)
        );

        const count = tvDocuments.filter(
            item => item.nhom === group.id
        ).length;

        card.appendChild(
            tvElement("p", "", count + " mục tư liệu")
        );

        const button = tvElement(
            "button",
            "tv-button",
            "Khám phá →"
        );

        button.type = "button";

        button.addEventListener("click", function () {

            tvSearch.value = "";

            tvType.value = "";

            tvFilter.value = group.id;

            tvRenderDocuments();

            document.getElementById("tvDirectory")
                .scrollIntoView({
                    behavior: "auto",
                    block: "start"
                });

        });

        card.appendChild(button);

        tvCategories.appendChild(card);

        const option = tvElement(
            "option",
            "",
            group.ten
        );

        option.value = group.id;

        tvFilter.appendChild(option);

    });

}

/* ANH BIA TAI LIEU */

function tvRenderCover(card, item, group) {

    const placeholder = tvElement(
        "div",
        "tv-cover-placeholder",
        group ? group.icon : "📄"
    );

    card.appendChild(placeholder);

    const coverUrl = tvSafeUrl(item.bia);

    if (!coverUrl) return;

    const image = document.createElement("img");

    image.className = "tv-cover";

    image.alt = item.ten;

    image.loading = "eager";

    image.addEventListener("load", function () {

        placeholder.replaceWith(image);

    });

    image.src = coverUrl;

}

/* MO TAI LIEU */

function tvOpenDocument(item) {

    const url = tvSafeUrl(item.url);

    if (!url) return;

    if (
        item.loai !== "pdf" &&
        item.loai !== "image" &&
        item.loai !== "video"
    ) {

        window.open(
            url,
            "_blank",
            "noopener,noreferrer"
        );

        return;

    }

    tvViewerTitle.textContent = item.ten;

    tvViewerContent.replaceChildren();

    tvOpenOriginal.href =
        tvSafeUrl(item.originalUrl) || url;

    if (item.loai === "image") {

        const image = document.createElement("img");

        image.src = url;

        image.alt = item.ten;

        tvViewerContent.appendChild(image);

    } else {

        const frame = document.createElement("iframe");

        frame.src = url;

        frame.title = item.ten;

        frame.allowFullscreen = true;

        tvViewerContent.appendChild(frame);

    }

    if (!tvViewer.open) {

        tvViewer.showModal();

    }

}

/* TAO THE TAI LIEU */

function tvCreateCard(item) {

    const card = tvElement(
        "article",
        "tv-card"
    );

    const group = tvGroups.find(
        group => group.id === item.nhom
    );

    tvRenderCover(card, item, group);

    card.appendChild(
        tvElement(
            "span",
            "tv-tag",
            group ? group.ten : "Tư liệu"
        )
    );

    card.appendChild(
        tvElement("h3", "", item.ten)
    );

    card.appendChild(
        tvElement(
            "p",
            "tv-meta",
            tvTypeNames[item.loai] || "Tài liệu"
        )
    );

    if (item.tacGia) {

        card.appendChild(
            tvElement(
                "p",
                "",
                item.tacGia
            )
        );

    }

    card.appendChild(
        tvElement("p", "", item.moTa)
    );

    const details = tvElement("details");

    details.appendChild(
        tvElement(
            "summary",
            "",
            "Thông tin tư liệu"
        )
    );

    details.appendChild(
        tvElement(
            "p",
            "",
            "Nguồn: " +
            (item.nguon || "Đang cập nhật.")
        )
    );

    if (item.nam) {

        details.appendChild(
            tvElement(
                "p",
                "",
                "Năm: " + item.nam
            )
        );

    }

    card.appendChild(details);

    const actions = tvElement(
        "div",
        "tv-actions"
    );

    const url = tvSafeUrl(item.url);

    if (url) {

        const button = tvElement(
            "button",
            "tv-button",
            item.loai === "pdf"
                ? "Đọc tài liệu →"
                : "Xem tư liệu →"
        );

        button.type = "button";

        button.addEventListener(
            "click",
            function () {

                tvOpenDocument(item);

            }
        );

        actions.appendChild(button);

        if (
            item.choTai === true &&
            new URL(url).origin ===
                window.location.origin
        ) {

            const download = tvElement(
                "a",
                "tv-outline",
                "Tải xuống"
            );

            download.href = url;

            download.download = "";

            actions.appendChild(download);

        }

    } else {

        actions.appendChild(
            tvElement(
                "p",
                "tv-status",
                "Đang bổ sung tư liệu"
            )
        );

    }

    card.appendChild(actions);

    return card;

}

/* LOC VA HIEN THI TAI LIEU */

function tvRenderDocuments() {

    const keyword = tvNormalize(tvSearch.value);

    const category = tvFilter.value;

    const type = tvType.value;

    const results = tvDocuments.filter(item => {

        const group = tvGroups.find(
            group => group.id === item.nhom
        );

        const content = tvNormalize([

            item.ten,

            item.tacGia,

            item.moTa,

            item.nguon,

            group ? group.ten : ""

        ].join(" "));

        return (

            content.includes(keyword) &&

            (!category || item.nhom === category) &&

            (!type || item.loai === type)

        );

    });

    tvList.replaceChildren();

    tvCount.textContent =
        "Số mục tư liệu hiển thị: " + results.length;

    if (!results.length) {

        tvList.appendChild(
            tvElement(
                "div",
                "tv-empty",
                "Không tìm thấy tư liệu phù hợp."
            )
        );

        return;

    }

    results.forEach(item => {

        tvList.appendChild(tvCreateCard(item));

    });

}

/* SU KIEN TIM KIEM */

tvSearch.addEventListener(
    "input",
    tvRenderDocuments
);

tvFilter.addEventListener(
    "change",
    tvRenderDocuments
);

tvType.addEventListener(
    "change",
    tvRenderDocuments
);

tvReset.addEventListener("click", function () {

    tvSearch.value = "";

    tvFilter.value = "";

    tvType.value = "";

    tvRenderDocuments();

});

/* DONG KHUNG DOC */

document.getElementById("tvViewerClose")
    .addEventListener("click", function () {

        tvViewer.close();

    });

tvViewer.addEventListener("close", function () {

    tvViewerContent.replaceChildren();

});

/* KHOI TAO */

tvRenderStats();

tvRenderCategories();

tvRenderDocuments();
