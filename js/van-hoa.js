
/* =====================================
   DU LIEU VAN HOA - LE HOI MO TRACH
===================================== */

"use strict";

const vhOfficialSource =
    "https://duongan.haiphong.gov.vn/tin-tuc-su-kien/le-hoi-truyen-thong-lang-mo-trach-ky-niem-1222-nam-ngay-sinh-duc-than-to-ho-vu-vo-viet-nam-thanh-861869";

const vhHeritageSource =
    "https://haiphong.nssc.gov.vn/lang-tien-si-mo-trach/";

const vhGroups = [

    {
        id: "le-hoi",
        ten: "Lễ hội truyền thống",
        icon: "🏮",
        moTa: "Ngày hội làng, nghi lễ và các hoạt động văn hóa."
    },

    {
        id: "tin-nguong",
        ten: "Tín ngưỡng – Thờ tự",
        icon: "🏛️",
        moTa: "Thành hoàng làng, Đức Thần Tổ và truyền thống thờ tự."
    },

    {
        id: "hieu-hoc",
        ten: "Truyền thống hiếu học",
        icon: "🎓",
        moTa: "Đất khoa bảng, khuyến học và khuyến tài."
    },

    {
        id: "phong-tuc",
        ten: "Phong tục – Tập quán",
        icon: "📖",
        moTa: "Nếp sống, sinh hoạt và văn hóa cộng đồng."
    },

    {
        id: "giai-thoai",
        ten: "Giai thoại Mộ Trạch",
        icon: "📜",
        moTa: "Sưu tầm những câu chuyện về làng và các bậc tiền nhân."
    },

    {
        id: "tu-lieu",
        ten: "Hình ảnh – Video",
        icon: "🎞️",
        moTa: "Lưu giữ những khoảnh khắc văn hóa qua các năm."
    }

];

/* DANH MUC BAI VIET */

const vhArticles = [

    {
        ten: "Lễ hội truyền thống làng Mộ Trạch",
        nhom: "le-hoi",
        icon: "🏮",

        moTa: "Lễ hội đầu xuân tưởng nhớ Đức Thần Tổ Vũ Hồn.",

        noiDung:
            "Lễ hội diễn ra vào dịp mùng 7 đến mùng 9 tháng Giêng âm lịch, với ngày chính hội là mùng 8. Các hoạt động truyền thống gồm rước kiệu, tế lễ và tưởng niệm công lao của Đức Thần Tổ Vũ Hồn.",

        nguon: vhOfficialSource
    },

    {
        ten: "Lễ hội Mộ Trạch năm 2026",
        nhom: "le-hoi",
        icon: "🎊",

        moTa: "Kỷ niệm 1222 năm ngày sinh Đức Thần Tổ.",

        noiDung:
            "Ngày 24/02/2026, tức mùng 8 tháng Giêng năm Bính Ngọ, lễ hội truyền thống được tổ chức tại làng Mộ Trạch, xã Đường An, thành phố Hải Phòng, kỷ niệm 1222 năm ngày sinh Đức Thần Tổ Vũ Hồn.",

        nguon: vhOfficialSource
    },

    {
        ten: "Tín ngưỡng thờ Đức Thần Tổ Vũ Hồn",
        nhom: "tin-nguong",
        icon: "🏛️",

        moTa: "Tưởng nhớ Thành hoàng làng và cội nguồn dòng họ.",

        noiDung:
            "Đức Thần Tổ Vũ Hồn được tôn kính là Thành hoàng làng Mộ Trạch. Việc tưởng niệm Ngài gắn với truyền thống tri ân tiên tổ và gìn giữ cội nguồn.",

        nguon: vhHeritageSource,

        lienKet: "gia-pha.html",
        tenLienKet: "Khám phá Dòng họ – Gia phả"
    },

    {
        ten: "Ngày tưởng niệm Đức Thần Tổ",
        nhom: "tin-nguong",
        icon: "🌿",

        moTa: "Mùng 3 tháng Chạp âm lịch.",

        noiDung:
            "Theo tư liệu giới thiệu di sản Mộ Trạch, mùng 3 tháng Chạp âm lịch là ngày tưởng niệm ngày hóa của Đức Thần Tổ Vũ Hồn.",

        nguon: vhHeritageSource
    },

    {
        ten: "Mộ Trạch – Làng Tiến sĩ",
        nhom: "hieu-hoc",
        icon: "🎓",

        moTa: "Niềm tự hào về truyền thống khoa bảng.",

        noiDung:
            "Mộ Trạch nổi tiếng với truyền thống hiếu học và khoa bảng. Các thế hệ người dân tiếp tục gìn giữ tinh thần trọng học, tôn sư trọng đạo và khuyến khích con cháu học tập.",

        nguon: vhHeritageSource,

        lienKet: "danh-nhan.html",
        tenLienKet: "Xem danh nhân khoa bảng"
    },

    {
        ten: "Khuyến học – Khuyến tài",
        nhom: "hieu-hoc",
        icon: "🏅",

        moTa: "Tiếp nối truyền thống học tập của quê hương.",

        noiDung:
            "Chuyên mục sưu tầm những tư liệu về hoạt động khuyến học, khuyến tài và các tấm gương học tập tiêu biểu của con em Mộ Trạch.",

        nguon: "Đang bổ sung tư liệu địa phương."
    },

    {
        ten: "Phong tục và nếp sống quê hương",
        nhom: "phong-tuc",
        icon: "📖",

        moTa: "Sưu tầm các giá trị văn hóa cộng đồng.",

        noiDung:
            "Nội dung về phong tục, tập quán, sinh hoạt làng xã và truyền thống gia đình đang được sưu tầm. Các bài viết sẽ được bổ sung sau khi đối chiếu tư liệu.",

        nguon: "Đang cập nhật."
    },

    {
        ten: "Giai thoại về các bậc tiền nhân",
        nhom: "giai-thoai",
        icon: "📜",

        moTa: "Sưu tầm chuyện kể về danh nhân Mộ Trạch.",

        noiDung:
            "Chuyên mục giới thiệu những câu chuyện dân gian và giai thoại về các bậc tiền nhân. Khi bổ sung tư liệu, cần phân biệt rõ giai thoại truyền miệng với sự kiện lịch sử đã được kiểm chứng.",

        nguon: "Đang sưu tầm."
    },

    {
        ten: "Album ảnh – Video lễ hội",
        nhom: "tu-lieu",
        icon: "🎞️",

        moTa: "Lưu giữ hình ảnh văn hóa qua các năm.",

        noiDung:
            "Hình ảnh, video và tư liệu lễ hội sẽ được cập nhật từ những nguồn được phép sử dụng.",

        nguon: "Đang cập nhật hình ảnh thực tế."
    }

];

/* LICH LE HOI TRUYEN THONG */

const vhEvents = [

    {
        ngay: "07 tháng Giêng",
        ten: "Chuẩn bị lễ hội",
        moTa: "Hoàn tất các công tác chuẩn bị cho ngày chính hội."
    },

    {
        ngay: "08 tháng Giêng",
        ten: "Chính hội Mộ Trạch",
        moTa: "Tưởng niệm ngày sinh Đức Thần Tổ, rước kiệu và tế lễ."
    },

    {
        ngay: "09 tháng Giêng",
        ten: "An vị Thành hoàng",
        moTa: "Rước kiệu từ Đình làng về Miếu Đường."
    },

    {
        ngay: "03 tháng Chạp",
        ten: "Tưởng niệm Đức Thần Tổ",
        moTa: "Ngày tưởng niệm ngày hóa của Đức Thần Tổ Vũ Hồn."
    }

];

/* LAY THANH PHAN GIAO DIEN */

const vhCategoryList =
    document.getElementById("vhCategories");

const vhEventList =
    document.getElementById("vhEvents");

const vhSearch =
    document.getElementById("vhSearch");

const vhFilter =
    document.getElementById("vhFilter");

const vhReset =
    document.getElementById("vhReset");

const vhList =
    document.getElementById("vhList");

const vhCount =
    document.getElementById("vhCount");

/* TAO PHAN TU HTML */

function vhElement(tag, className, content) {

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

function vhNormalize(text) {

    return String(text || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/Đ/g, "D")
        .toLowerCase()
        .trim();

}

/* CUON XUONG DANH MUC */

function vhScrollToDirectory() {

    document.getElementById("vhDirectory")
        .scrollIntoView({
            behavior: "auto",
            block: "start"
        });

}

/* TAO CAC NHOM VAN HOA */

function vhRenderCategories() {

    vhCategoryList.replaceChildren();

    vhGroups.forEach(group => {

        const card = vhElement("article", "vh-card");

        card.appendChild(
            vhElement("div", "vh-card-icon", group.icon)
        );

        card.appendChild(
            vhElement("h3", "", group.ten)
        );

        card.appendChild(
            vhElement("p", "", group.moTa)
        );

        const button = vhElement(
            "button",
            "vh-button",
            "Khám phá →"
        );

        button.type = "button";

        button.addEventListener("click", function () {

            vhSearch.value = "";

            vhFilter.value = group.id;

            vhRenderArticles();

            vhScrollToDirectory();

        });

        card.appendChild(button);

        vhCategoryList.appendChild(card);

        const option = vhElement(
            "option",
            "",
            group.ten
        );

        option.value = group.id;

        vhFilter.appendChild(option);

    });

}

/* HIEN THI LICH LE HOI */

function vhRenderEvents() {

    vhEventList.replaceChildren();

    vhEvents.forEach(event => {

        const row = vhElement("article", "vh-event");

        row.appendChild(
            vhElement("div", "vh-event-date", event.ngay)
        );

        const content = vhElement(
            "div",
            "vh-event-content"
        );

        content.appendChild(
            vhElement("h3", "", event.ten)
        );

        content.appendChild(
            vhElement("p", "", event.moTa)
        );

        row.appendChild(content);

        vhEventList.appendChild(row);

    });

}

/* TAO THE TU LIEU */

function vhCreateArticle(item) {

    const card = vhElement("article", "vh-card");

    const group = vhGroups.find(
        group => group.id === item.nhom
    );

    card.appendChild(
        vhElement("div", "vh-card-icon", item.icon)
    );

    card.appendChild(
        vhElement("span", "vh-tag", group ? group.ten : "")
    );

    card.appendChild(
        vhElement("h3", "", item.ten)
    );

    card.appendChild(
        vhElement("p", "", item.moTa)
    );

    const details = vhElement("details");

    details.appendChild(
        vhElement("summary", "", "Xem chi tiết →")
    );

    details.appendChild(
        vhElement("p", "", item.noiDung)
    );

    const source = vhElement(
        "div",
        "vh-source",
        "Nguồn: "
    );

    if (item.nguon && /^https?:\/\//i.test(item.nguon)) {

        const link = vhElement(
            "a",
            "",
            "Xem tài liệu tham khảo ↗"
        );

        link.href = item.nguon;

        link.target = "_blank";

        link.rel = "noopener noreferrer";

        source.appendChild(link);

    } else {

        source.appendChild(
            document.createTextNode(
                item.nguon || "Đang cập nhật."
            )
        );

    }

    details.appendChild(source);

    if (item.lienKet) {

        const more = vhElement(
            "a",
            "vh-button",
            item.tenLienKet + " →"
        );

        more.href = item.lienKet;

        more.style.marginTop = "15px";

        details.appendChild(more);

    }

    card.appendChild(details);

    return card;

}

/* LOC VA HIEN THI BAI VIET */

function vhRenderArticles() {

    const keyword = vhNormalize(vhSearch.value);

    const category = vhFilter.value;

    const results = vhArticles.filter(item => {

        const text = vhNormalize(
            item.ten + " " +
            item.moTa + " " +
            item.noiDung
        );

        return text.includes(keyword) &&
            (!category || item.nhom === category);

    });

    vhList.replaceChildren();

    vhCount.textContent =
        "Số tư liệu hiển thị: " + results.length;

    if (!results.length) {

        vhList.appendChild(
            vhElement(
                "div",
                "vh-empty",
                "Không tìm thấy tư liệu phù hợp."
            )
        );

        return;

    }

    results.forEach(item => {

        vhList.appendChild(vhCreateArticle(item));

    });

}

/* HIEN THI ANH LE HOI */

function vhRenderFestivalPhoto() {

    const container =
        document.getElementById("vhFestivalPhoto");

    const fallback = vhElement(
        "div",
        "vh-festival-placeholder",
        "🏮 Hình ảnh lễ hội truyền thống đang được bổ sung."
    );

    container.appendChild(fallback);

    const photo = document.createElement("img");

    photo.className = "vh-festival-photo";

    photo.alt = "Lễ hội truyền thống làng Mộ Trạch";

    photo.loading = "eager";

    photo.addEventListener("load", function () {

        container.replaceChildren(photo);

    });

    photo.addEventListener("error", function () {

        // Giu lai thong bao khi chua co anh.

    });

    photo.src =
        "../images/van-hoa/le-hoi-mo-trach.jpg";

}

/* SU KIEN TIM KIEM */

vhSearch.addEventListener("input", vhRenderArticles);

vhFilter.addEventListener("change", vhRenderArticles);

vhReset.addEventListener("click", function () {

    vhSearch.value = "";

    vhFilter.value = "";

    vhRenderArticles();

});

document.getElementById("vhFestivalMore")
    .addEventListener("click", function (event) {

        event.preventDefault();

        vhSearch.value = "";

        vhFilter.value = "le-hoi";

        vhRenderArticles();

        vhScrollToDirectory();

    });

/* KHOI TAO */

vhRenderCategories();

vhRenderEvents();

vhRenderArticles();

vhRenderFestivalPhoto();
