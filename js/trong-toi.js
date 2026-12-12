
/* =====================================
   MO TRACH TRONG TOI
   VERSION 1.0
===================================== */

"use strict";

/* CAC NHOM NOI DUNG */

const ttGroups = [

    {
        id: "ky-uc",
        ten: "Ký ức làng quê",
        icon: "🏡",
        moTa: "Những kỷ niệm không thể nào quên."
    },

    {
        id: "xua-va-nay",
        ten: "Mộ Trạch xưa và nay",
        icon: "🖼️",
        moTa: "Hình ảnh quê hương qua các thời kỳ."
    },

    {
        id: "tho-ca",
        ten: "Thơ ca – Tản văn",
        icon: "📖",
        moTa: "Những sáng tác viết về quê hương."
    },

    {
        id: "xa-que",
        ten: "Người con xa quê",
        icon: "❤️",
        moTa: "Dẫu đi xa vẫn nhớ về nguồn cội."
    },

    {
        id: "tien-nhan",
        ten: "Chuyện kể của tiền nhân",
        icon: "📜",
        moTa: "Lưu giữ lời kể của các bậc cao niên."
    },

    {
        id: "dong-huong",
        ten: "Kết nối đồng hương",
        icon: "🤝",
        moTa: "Gắn kết những người cùng quê hương."
    },

    {
        id: "tri-an",
        ten: "Tri ân và đóng góp",
        icon: "🌷",
        moTa: "Lan tỏa những nghĩa cử đẹp."
    }

];

/* =====================================
   DANH MUC BAI VIET
===================================== */

const ttArticles = [

    {
        ten: "Mộ Trạch – Miền quê trong trái tim",

        nhom: "ky-uc",

        tacGia: "Ban biên tập Di sản Mộ Trạch",

        moTa:
            "Những tình cảm dành cho quê hương và nguồn cội.",

        noiDung:
            "Có những miền quê chỉ cần nhắc đến tên đã khiến lòng người bồi hồi. Với những người con Mộ Trạch, quê hương là nơi lưu giữ tình cảm gia đình, truyền thống hiếu học và những ký ức bình dị.\n\nDù cuộc sống đổi thay, tình yêu quê hương vẫn là sợi dây kết nối các thế hệ, nhắc nhở mỗi người biết trân trọng nguồn cội và gìn giữ những giá trị tốt đẹp.",

        anh: "",

        nguon: "Bài giới thiệu chuyên mục."
    },

    {
        ten: "Gìn giữ hình ảnh Mộ Trạch qua thời gian",

        nhom: "xua-va-nay",

        tacGia: "Ban biên tập Di sản Mộ Trạch",

        moTa:
            "Mỗi bức ảnh là một phần ký ức quê hương.",

        noiDung:
            "Những hình ảnh về đường làng, mái đình, nhà thờ họ, lễ hội và đời sống nhân dân là nguồn tư liệu quý giá.\n\nChuyên mục Mộ Trạch xưa và nay được xây dựng nhằm sưu tầm, bảo tồn và giới thiệu những hình ảnh chân thực về quê hương qua các thời kỳ.",

        anh: "",

        nguon: "Bài giới thiệu hoạt động sưu tầm."
    },

    {
        ten: "Nhớ về quê hương",

        nhom: "tho-ca",

        tacGia: "Sáng tác minh họa",

        moTa:
            "Một bài thơ nhỏ dành tặng những người con Mộ Trạch.",

        noiDung:
            "Dẫu đi khắp nẻo đường xa,\nTrong tim vẫn nhớ quê nhà thân thương.\nMái đình, ngõ nhỏ, con đường,\nBao năm còn đọng vấn vương nghĩa tình.\n\nMộ Trạch đẹp mãi trong mình,\nNguồn xưa vun đắp hành trình hôm nay.\nChung tay gìn giữ từng ngày,\nCho quê hương mãi đong đầy yêu thương.",

        anh: "",

        nguon: "Thơ minh họa được biên soạn cho website."
    },

    {
        ten: "Dẫu đi xa vẫn nhớ về Mộ Trạch",

        nhom: "xa-que",

        tacGia: "Ban biên tập Di sản Mộ Trạch",

        moTa:
            "Quê hương là điểm tựa tinh thần của mỗi người.",

        noiDung:
            "Dù sinh sống ở những miền đất khác nhau, mỗi người con xa quê đều có thể góp phần xây dựng Mộ Trạch bằng những việc làm thiết thực, bằng tri thức, tình cảm và sự sẻ chia.\n\nChuyên mục mong muốn đón nhận những câu chuyện chân thực của bà con xa quê, để tình yêu Mộ Trạch tiếp tục được lan tỏa.",

        anh: "",

        nguon: "Bài giới thiệu chuyên mục."
    },

    {
        ten: "Kết nối những người con cùng nguồn cội",

        nhom: "dong-huong",

        tacGia: "Ban biên tập Di sản Mộ Trạch",

        moTa:
            "Xây dựng không gian kết nối cộng đồng Mộ Trạch.",

        noiDung:
            "Website hướng tới việc kết nối bà con, các dòng họ và những người con Mộ Trạch đang sinh sống, học tập, công tác ở nhiều nơi.\n\nMỗi câu chuyện được chia sẻ, mỗi tư liệu được lưu giữ đều có thể góp phần làm phong phú thêm kho di sản chung của quê hương.",

        anh: "",

        nguon: "Bài giới thiệu chuyên mục."
    },

    {
        ten: "Tri ân các thế hệ đi trước",

        nhom: "tri-an",

        tacGia: "Ban biên tập Di sản Mộ Trạch",

        moTa:
            "Gìn giữ đạo lý uống nước nhớ nguồn.",

        noiDung:
            "Trân trọng những giá trị mà các thế hệ đi trước đã vun đắp là trách nhiệm và niềm tự hào của thế hệ hôm nay.\n\nChuyên mục hướng tới ghi nhận những đóng góp thiết thực trong công tác gìn giữ di sản, khuyến học và xây dựng quê hương.",

        anh: "",

        nguon: "Bài giới thiệu chuyên mục."
    }

];

/* =====================================
   DANH MUC ANH TU LIEU

   Them anh moi vao danh sach nay.
   Chi su dung anh duoc phep cong bo.
===================================== */




const ttPhotos = [

    {
        ten: "Mộ Trạch quê hương",

        src: "../images/trong-toi/mo-trach-trong-toi.jpg",

        moTa: "Toàn cảnh quê hương Mộ Trạch.",

        nguon: "Tư liệu do quản trị viên cung cấp."
    },

    {
        ten: "Mộ Trạch xưa – Ảnh 1",

        src: "../images/trong-toi/mo-trach-xua-01.jpg",

        moTa: "Hình ảnh kiến trúc Mộ Trạch xưa.",

        nguon: "Tư liệu sưu tầm."
    },

    {
        ten: "Mộ Trạch xưa – Ảnh 2",

        src: "../images/trong-toi/mo-trach-xua-02.jpg",

        moTa: "Những ký ức về đời sống Mộ Trạch xưa.",

        nguon: "Tư liệu sưu tầm."
    }

];



/* CAU HINH PHAN TRANG */

const ttPageSize = 9;

let ttCurrentPage = 1;

let ttAvailablePhotos = [];

let ttCurrentPhoto = 0;

/* LAY THANH PHAN GIAO DIEN */

const ttCategories =
    document.getElementById("ttCategories");

const ttSearch =
    document.getElementById("ttSearch");

const ttFilter =
    document.getElementById("ttFilter");

const ttReset =
    document.getElementById("ttReset");

const ttList =
    document.getElementById("ttList");

const ttCount =
    document.getElementById("ttCount");

const ttPagination =
    document.getElementById("ttPagination");

const ttGallery =
    document.getElementById("ttGallery");

const ttLightbox =
    document.getElementById("ttLightbox");

const ttLightboxImage =
    document.getElementById("ttLightboxImage");

const ttLightboxTitle =
    document.getElementById("ttLightboxTitle");

const ttLightboxCaption =
    document.getElementById("ttLightboxCaption");

/* TAO PHAN TU HTML */

function ttElement(tag, className, content) {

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

function ttNormalize(value) {

    return String(value || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/Đ/g, "D")
        .toLowerCase()
        .trim();

}

/* CUON DEN NOI DUNG */

function ttScrollTo(id) {

    const element = document.getElementById(id);

    if (element) {

        element.scrollIntoView({
            behavior: "auto",
            block: "start"
        });

    }

}

/* HIEN THI CAC NHOM */

function ttRenderCategories() {

    ttCategories.replaceChildren();

    ttFilter.replaceChildren();

    const allOption = ttElement(
        "option",
        "",
        "Tất cả chủ đề"
    );

    allOption.value = "";

    ttFilter.appendChild(allOption);

    ttGroups.forEach(group => {

        const card = ttElement(
            "article", "tt-category"
        );

        card.appendChild(
            ttElement("div", "tt-icon", group.icon)
        );

        card.appendChild(
            ttElement("h3", "", group.ten)
        );

        card.appendChild(
            ttElement("p", "", group.moTa)
        );

        const count = ttArticles.filter(
            item => item.nhom === group.id
        ).length;

        card.appendChild(
            ttElement(
                "div",
                "tt-category-count",
                count + " bài viết"
            )
        );

        const button = ttElement(
            "button",
            "tt-button",
            "Khám phá →"
        );

        button.type = "button";

        button.addEventListener("click", function () {

            ttSearch.value = "";

            ttFilter.value = group.id;

            ttRenderArticles();

            ttScrollTo("ttDirectory");

        });

        card.appendChild(button);

        ttCategories.appendChild(card);

        const option = ttElement(
            "option", "", group.ten
        );

        option.value = group.id;

        ttFilter.appendChild(option);

    });

    /* THE GUI BAI CONG DONG */

    const contributeCard = ttElement(
        "article", "tt-category"
    );

    contributeCard.appendChild(
        ttElement("div", "tt-icon", "✍️")
    );

    contributeCard.appendChild(
        ttElement("h3", "", "Gửi bài viết của bạn")
    );

    contributeCard.appendChild(
        ttElement(
            "p",
            "",
            "Cùng góp thêm những trang ký ức quê hương."
        )
    );

    const contributeLink = ttElement(
        "a",
        "tt-button",
        "Đóng góp →"
    );

    contributeLink.href = "#ttContribute";

    contributeCard.appendChild(contributeLink);

    ttCategories.appendChild(contributeCard);

}

/* ANH DAI DIEN */

function ttRenderCover() {

    const container =
        document.getElementById("ttCover");

    const fallback = ttElement(
        "div",
        "tt-placeholder",
        "🏡 Hình ảnh quê hương đang được bổ sung."
    );

    container.replaceChildren(fallback);

    const image = document.createElement("img");

    image.className = "tt-cover-image";

    image.alt = "Quê hương Mộ Trạch";

    image.addEventListener("load", function () {

        container.replaceChildren(image);

    });

    image.src =
        "../images/trong-toi/mo-trach-trong-toi.jpg";

}

/* ANH BAI VIET */

function ttRenderArticleImage(card, item, group) {

    const fallback = ttElement(
        "div",
        "tt-card-placeholder",
        group ? group.icon : "📖"
    );

    card.appendChild(fallback);

    if (!item.anh) return;

    const image = document.createElement("img");

    image.className = "tt-card-image";

    image.alt = item.ten;

    image.addEventListener("load", function () {

        fallback.replaceWith(image);

    });

    image.src = item.anh;

}

/* TAO THE BAI VIET */

function ttCreateCard(item) {

    const card = ttElement(
        "article", "tt-card"
    );

    const group = ttGroups.find(
        group => group.id === item.nhom
    );

    ttRenderArticleImage(card, item, group);

    const body = ttElement(
        "div", "tt-card-body"
    );

    body.appendChild(
        ttElement(
            "span",
            "tt-tag",
            group ? group.ten : "Ký ức quê hương"
        )
    );

    body.appendChild(
        ttElement("h3", "", item.ten)
    );

    if (item.tacGia) {

        body.appendChild(
            ttElement(
                "div",
                "tt-author",
                "Tác giả: " + item.tacGia
            )
        );

    }

    body.appendChild(
        ttElement("p", "", item.moTa)
    );

    const details = ttElement("details");

    details.appendChild(
        ttElement("summary", "", "Đọc tiếp →")
    );

    details.appendChild(
        ttElement("p", "", item.noiDung)
    );

    details.appendChild(
        ttElement(
            "p",
            "tt-source",
            "Nguồn: " +
            (item.nguon || "Đang cập nhật.")
        )
    );

    body.appendChild(details);

    card.appendChild(body);

    return card;

}

/* TIM KIEM VA PHAN TRANG */

function ttRenderArticles(resetPage = true) {

    if (resetPage !== false) {
        ttCurrentPage = 1;
    }

    const keyword = ttNormalize(ttSearch.value);

    const category = ttFilter.value;

    const results = ttArticles.filter(item => {

        const content = ttNormalize([

            item.ten,
            item.tacGia,
            item.moTa,
            item.noiDung

        ].join(" "));

        return content.includes(keyword) &&
            (!category || item.nhom === category);

    });

    ttList.replaceChildren();

    ttPagination.replaceChildren();

    if (!results.length) {

        ttCount.textContent =
            "Số bài viết hiển thị: 0";

        ttList.appendChild(
            ttElement(
                "div",
                "tt-empty",
                keyword
                    ? "Không tìm thấy bài viết phù hợp."
                    : "Chuyên mục đang được sưu tầm tư liệu."
            )
        );

        return;

    }

    const totalPages =
        Math.ceil(results.length / ttPageSize);

    ttCurrentPage = Math.max(
        1, Math.min(ttCurrentPage, totalPages)
    );

    const start =
        (ttCurrentPage - 1) * ttPageSize;

    const end =
        Math.min(start + ttPageSize, results.length);

    ttCount.textContent =
        "Hiển thị bài " +
        (start + 1) +
        "–" +
        end +
        " / " +
        results.length +
        " bài viết";

    results.slice(start, end).forEach(item => {

        ttList.appendChild(ttCreateCard(item));

    });

    ttRenderPagination(totalPages);

}

/* DIEU KHIEN PHAN TRANG */

function ttRenderPagination(totalPages) {

    ttPagination.replaceChildren();

    if (totalPages <= 1) return;

    function createButton(label, page, disabled, active) {

        const button = ttElement(
            "button", "tt-page-btn", label
        );

        button.type = "button";

        button.disabled = disabled;

        if (active) {

            button.classList.add("active");

            button.setAttribute(
                "aria-current", "page"
            );

        }

        button.addEventListener("click", function () {

            ttCurrentPage = page;

            ttRenderArticles(false);

            ttScrollTo("ttDirectory");

        });

        ttPagination.appendChild(button);

    }

    createButton(
        "‹",
        ttCurrentPage - 1,
        ttCurrentPage === 1,
        false
    );

    const first = Math.max(
        1, ttCurrentPage - 2
    );

    const last = Math.min(
        totalPages, ttCurrentPage + 2
    );

    for (let i = first; i <= last; i++) {

        createButton(
            String(i),
            i,
            false,
            i === ttCurrentPage
        );

    }

    createButton(
        "›",
        ttCurrentPage + 1,
        ttCurrentPage === totalPages,
        false
    );

}

/* THONG KE */

function ttRenderStats() {

    document.getElementById("ttTotal")
        .textContent = ttArticles.length;

    document.getElementById("ttGroupCount")
        .textContent = ttGroups.length;

    document.getElementById("ttPhotoCount")
        .textContent = ttAvailablePhotos.length;

}

/* KIEM TRA ANH TON TAI */

function ttCheckPhoto(photo) {

    return new Promise(resolve => {

        const image = new Image();

        image.onload = function () {

            resolve(photo);

        };

        image.onerror = function () {

            resolve(null);

        };

        image.src = photo.src;

    });

}

/* HIEN THI ALBUM ANH */

async function ttRenderGallery() {

    ttGallery.replaceChildren(
        ttElement(
            "div",
            "tt-empty",
            "Đang tải ảnh tư liệu..."
        )
    );

    const results = await Promise.all(
        ttPhotos.map(ttCheckPhoto)
    );

    ttAvailablePhotos = results.filter(Boolean);

    ttGallery.replaceChildren();

    ttRenderStats();

    if (!ttAvailablePhotos.length) {

        ttGallery.appendChild(
            ttElement(
                "div",
                "tt-empty",
                "Album ảnh đang được bổ sung."
            )
        );

        return;

    }

    ttAvailablePhotos.forEach((photo, index) => {

        const card = ttElement(
            "button",
            "tt-gallery-card"
        );

        card.type = "button";

        const image = document.createElement("img");

        image.src = photo.src;

        image.alt = photo.ten;

        image.loading = "lazy";

        card.appendChild(image);

        card.appendChild(
            ttElement("span", "", photo.ten)
        );

        card.addEventListener("click", function () {

            ttOpenPhoto(index);

        });

        ttGallery.appendChild(card);

    });

}

/* MO ANH PHONG TO */

function ttOpenPhoto(index) {

    if (!ttAvailablePhotos.length) return;

    ttCurrentPhoto = Math.max(
        0,
        Math.min(index, ttAvailablePhotos.length - 1)
    );

    ttShowPhoto();

    if (!ttLightbox.open) {

        ttLightbox.showModal();

    }

}

/* HIEN THI ANH HIEN TAI */

function ttShowPhoto() {

    const photo =
        ttAvailablePhotos[ttCurrentPhoto];

    if (!photo) return;

    ttLightboxImage.src = photo.src;

    ttLightboxImage.alt = photo.ten;

    ttLightboxTitle.textContent = photo.ten;

    ttLightboxCaption.textContent =
        photo.moTa +
        " — Nguồn: " +
        photo.nguon;

    document.getElementById("ttPhotoIndex")
        .textContent =
            (ttCurrentPhoto + 1) +
            " / " +
            ttAvailablePhotos.length;

    document.getElementById("ttPrev")
        .disabled = ttCurrentPhoto === 0;

    document.getElementById("ttNext")
        .disabled =
            ttCurrentPhoto ===
            ttAvailablePhotos.length - 1;

}

/* DIEU KHIEN ALBUM */

document.getElementById("ttPrev")
    .addEventListener("click", function () {

        if (ttCurrentPhoto > 0) {

            ttCurrentPhoto--;

            ttShowPhoto();

        }

    });

document.getElementById("ttNext")
    .addEventListener("click", function () {

        if (
            ttCurrentPhoto <
            ttAvailablePhotos.length - 1
        ) {

            ttCurrentPhoto++;

            ttShowPhoto();

        }

    });

document.getElementById("ttLightboxClose")
    .addEventListener("click", function () {

        ttLightbox.close();

    });

ttLightbox.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            document.getElementById("ttPrev").click();

        }

        if (event.key === "ArrowRight") {

            event.preventDefault();

            document.getElementById("ttNext").click();

        }

    }
);

/* SU KIEN TIM KIEM */

ttSearch.addEventListener(
    "input", ttRenderArticles
);

ttFilter.addEventListener(
    "change", ttRenderArticles
);

ttReset.addEventListener("click", function () {

    ttSearch.value = "";

    ttFilter.value = "";

    ttRenderArticles();

});

/* KHOI TAO */

ttRenderCategories();

ttRenderArticles();

ttRenderStats();

ttRenderCover();

ttRenderGallery();
