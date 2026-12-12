
import { supabase } from "./supabase-client.js";

/* =====================================
   MO TRACH HOM NAY
   VERSION 1.0
===================================== */

"use strict";

/* CAC NHOM NOI DUNG */

const hnGroups = [

    {
        id: "tin-tuc",
        ten: "Tin tức – Sự kiện",
        icon: "📰",
        moTa: "Những sự kiện và hoạt động nổi bật của quê hương."
    },

    {
        id: "dien-mao",
        ten: "Diện mạo quê hương",
        icon: "🏡",
        moTa: "Cảnh quan, đường làng và những đổi thay."
    },

    {
        id: "giao-duc",
        ten: "Giáo dục – Khuyến học",
        icon: "🎓",
        moTa: "Tiếp nối truyền thống hiếu học và khoa bảng."
    },

    {
        id: "kinh-te",
        ten: "Kinh tế – Đời sống",
        icon: "🌾",
        moTa: "Sản xuất, kinh doanh và đời sống nhân dân."
    },

    {
        id: "cong-dong",
        ten: "Hoạt động cộng đồng",
        icon: "🤝",
        moTa: "Kết nối bà con và con em xa quê."
    },

    {
        id: "guong-sang",
        ten: "Gương sáng Mộ Trạch",
        icon: "🏅",
        moTa: "Những tấm gương và việc làm ý nghĩa."
    },

    {
        id: "moi-truong",
        ten: "Môi trường – Cảnh quan",
        icon: "🌳",
        moTa: "Xây dựng quê hương xanh, sạch, đẹp."
    },

    {
        id: "chuyen-doi-so",
        ten: "Chuyển đổi số",
        icon: "💻",
        moTa: "Ứng dụng công nghệ trong bảo tồn di sản."
    }

];

/* =====================================
   NOI DUNG BAN DAU
===================================== */

let hnArticles = [

    {
        ten: "Kết nối di sản Mộ Trạch trong thời đại số",

        nhom: "chuyen-doi-so",

        moTa:
            "Xây dựng không gian số để giới thiệu lịch sử, văn hóa và truyền thống quê hương.",

        noiDung:
            "Website Di sản Mộ Trạch hướng tới việc kết nối các nguồn tư liệu về di tích, danh nhân, gia phả, văn hóa, lễ hội và thư viện số. Đây là một hình thức góp phần bảo tồn, giới thiệu và lan tỏa những giá trị của quê hương.",

        anh: "",

        ngay: "",

        lienKet: "../index.html",

        tenLienKet: "Khám phá website di sản"
    },

    {
        ten: "Tiếp nối truyền thống hiếu học Mộ Trạch",

        nhom: "giao-duc",

        moTa:
            "Phát huy truyền thống trọng học, trọng tài của các thế hệ tiền nhân.",

        noiDung:
            "Chuyên mục hướng tới việc giới thiệu các hoạt động khuyến học, khuyến tài và những tấm gương học tập tiêu biểu của con em Mộ Trạch. Những thông tin cụ thể sẽ được bổ sung từ các nguồn tư liệu thực tế.",

        anh: "",

        ngay: "",

        lienKet: "danh-nhan.html",

        tenLienKet: "Tìm hiểu truyền thống khoa bảng"
    },

    {
        ten: "Chung tay gìn giữ di sản quê hương",

        nhom: "cong-dong",

        moTa:
            "Kết nối các thế hệ người dân Mộ Trạch trong công tác bảo tồn di sản.",

        noiDung:
            "Kính mời bà con và con em Mộ Trạch cùng đóng góp hình ảnh, tài liệu, gia phả, những câu chuyện và sáng kiến nhằm gìn giữ các giá trị lịch sử, văn hóa của quê hương.",

        anh: "",

        ngay: "",

        lienKet: "thu-vien.html",

        tenLienKet: "Khám phá thư viện di sản số"
    }

];

/* LUU NOI DUNG GIOI THIEU BAN DAU */

const hnDefaultArticles = [...hnArticles];

/* LAY THANH PHAN GIAO DIEN */

/* CAU HINH PHAN TRANG */

const hnPageSize = 9;

let hnCurrentPage = 1;

const hnCategories =
    document.getElementById("hnCategories");

const hnSearch =
    document.getElementById("hnSearch");

const hnFilter =
    document.getElementById("hnFilter");

const hnReset =
    document.getElementById("hnReset");

const hnCount =
    document.getElementById("hnCount");

const hnList =
    document.getElementById("hnList");

/* TAO PHAN TU */

function hnElement(tag, className, content) {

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

function hnNormalize(value) {

    return String(value || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/Đ/g, "D")
        .toLowerCase()
        .trim();

}

/* KIEM TRA LIEN KET */

function hnSafeUrl(value) {

    if (!value) return null;

    try {

        const url = new URL(
            value,
            window.location.href
        );

        if (
            url.protocol === "https:" ||
            url.protocol === "http:"
        ) {
            return url.href;
        }

    } catch (error) {

        return null;

    }

    return null;

}

/* HIEN THI CAC CHU DE */

function hnRenderCategories() {

    hnCategories.replaceChildren();

    hnFilter.replaceChildren();

    const allOption = hnElement(
        "option", "", "Tất cả chủ đề"
    );

    allOption.value = "";

    hnFilter.appendChild(allOption);

    hnGroups.forEach(group => {

        const card = hnElement(
            "article", "hn-category"
        );

        card.appendChild(
            hnElement("div", "hn-icon", group.icon)
        );

        card.appendChild(
            hnElement("h3", "", group.ten)
        );

        card.appendChild(
            hnElement("p", "", group.moTa)
        );

/* HIEN THI SO LUONG BAI VIET */

const countBox = hnElement(
    "div",
    "hn-category-count"
);

countBox.dataset.category = group.id;

countBox.appendChild(
    hnElement("strong", "", "0")
);

countBox.appendChild(
    hnElement("span", "", "Bài viết")
);

card.appendChild(countBox);

        const button = hnElement(
            "button",
            "hn-button",
            "Khám phá →"
        );

        button.type = "button";

        button.addEventListener("click", function () {

            hnSearch.value = "";

            hnFilter.value = group.id;

            hnRenderArticles();

            document.getElementById("hnNews")
                .scrollIntoView({
                    behavior: "auto",
                    block: "start"
                });

        });

        card.appendChild(button);

        hnCategories.appendChild(card);

        const option = hnElement(
            "option", "", group.ten
        );

        option.value = group.id;

        hnFilter.appendChild(option);

    });

}

/* ANH BAI VIET */

/* =====================================
   THONG KE BAI VIET THEO DANH MUC
===================================== */

function hnUpdateCategoryCounts() {

    const countBoxes = document.querySelectorAll(
        ".hn-category-count"
    );

    countBoxes.forEach(box => {

        const category = box.dataset.category;

        const count = hnArticles.filter(
            item => item.nhom === category
        ).length;

        const number = box.querySelector("strong");

        if (number) {

            number.textContent = count;

        }

    });

}

function hnRenderImage(card, item, group) {

    const fallback = hnElement(
        "div",
        "hn-card-placeholder",
        group ? group.icon : "📰"
    );

    card.appendChild(fallback);

    const url = hnSafeUrl(item.anh);

    if (!url) return;

    const image = document.createElement("img");

    image.className = "hn-card-image";

    image.alt = item.ten;

    image.loading = "eager";

    image.addEventListener("load", function () {

        fallback.replaceWith(image);

    });

    image.src = url;

}

/* TAO THE BAI VIET */

function hnCreateCard(item) {

    const card = hnElement(
        "article", "hn-card"
    );

    const group = hnGroups.find(
        group => group.id === item.nhom
    );

    hnRenderImage(card, item, group);

    const body = hnElement(
        "div", "hn-card-body"
    );

    body.appendChild(
        hnElement(
            "span",
            "hn-tag",
            group ? group.ten : "Tin tức"
        )
    );

    body.appendChild(
        hnElement("h3", "", item.ten)
    );

    if (item.ngay) {

        body.appendChild(
            hnElement(
                "div",
                "hn-date",
                item.ngay
            )
        );

    }

    body.appendChild(
        hnElement("p", "", item.moTa)
    );

    const details = hnElement("details");

    details.appendChild(
        hnElement("summary", "", "Đọc tiếp →")
    );

    details.appendChild(
        hnElement("p", "", item.noiDung)
    );

    const url = hnSafeUrl(item.lienKet);

    if (url) {

        const link = hnElement(
            "a",
            "hn-button",
            (item.tenLienKet || "Xem thêm") + " →"
        );

        link.href = url;

        details.appendChild(link);

    }

    body.appendChild(details);

    card.appendChild(body);

    return card;

}

/* LOC BAI VIET */


function hnRenderArticles(resetPage = true) {
hnUpdateCategoryCounts();
    if (resetPage !== false) {
        hnCurrentPage = 1;
    }

    const keyword = hnNormalize(hnSearch.value);

    const category = hnFilter.value;

    const results = hnArticles.filter(item => {

        const content = hnNormalize([
            item.ten,
            item.moTa,
            item.noiDung
        ].join(" "));

        return content.includes(keyword) &&
            (!category || item.nhom === category);

    });

    hnList.replaceChildren();

    const pagination =
        document.getElementById("hnPagination");

    pagination.replaceChildren();

    if (!results.length) {

        hnCount.textContent =
            "Số bài viết hiển thị: 0";

        hnList.appendChild(
            hnElement(
                "div",
                "hn-empty",
                keyword
                    ? "Không tìm thấy bài viết phù hợp."
                    : "Chuyên mục đang được bổ sung tin tức và tư liệu."
            )
        );

        return;

    }

    const totalPages =
        Math.ceil(results.length / hnPageSize);

    hnCurrentPage = Math.max(
        1,
        Math.min(hnCurrentPage, totalPages)
    );

    const start =
        (hnCurrentPage - 1) * hnPageSize;

    const end =
        Math.min(start + hnPageSize, results.length);

    const pageItems =
        results.slice(start, end);

    hnCount.textContent =
        "Hiển thị bài " +
        (start + 1) +
        "–" +
        end +
        " / " +
        results.length +
        " bài viết";

    pageItems.forEach(item => {

        hnList.appendChild(
            hnCreateCard(item)
        );

    });

    hnRenderPagination(totalPages);

}


/* =====================================
   DIEU KHIEN PHAN TRANG
===================================== */

function hnRenderPagination(totalPages) {

    const container =
        document.getElementById("hnPagination");

    container.replaceChildren();

    if (totalPages <= 1) return;

    function createButton(label, page, disabled, active) {

        const button = hnElement(
            "button",
            "hn-page-btn",
            label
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

            hnCurrentPage = page;

            hnRenderArticles(false);

            document.getElementById("hnNews")
                .scrollIntoView({
                    behavior: "auto",
                    block: "start"
                });

        });

        container.appendChild(button);

    }

    createButton(
        "«",
        1,
        hnCurrentPage === 1,
        false
    );

    createButton(
        "‹",
        hnCurrentPage - 1,
        hnCurrentPage === 1,
        false
    );

    const first = Math.max(
        1, hnCurrentPage - 2
    );

    const last = Math.min(
        totalPages, hnCurrentPage + 2
    );

    for (let i = first; i <= last; i++) {

        createButton(
            String(i),
            i,
            false,
            hnCurrentPage === i
        );

    }

    createButton(
        "›",
        hnCurrentPage + 1,
        hnCurrentPage === totalPages,
        false
    );

    createButton(
        "»",
        totalPages,
        hnCurrentPage === totalPages,
        false
    );

}

/* ANH TOAN CANH QUE HUONG */

function hnRenderCover() {

    const container =
        document.getElementById("hnCover");

    const fallback = hnElement(
        "div",
        "hn-placeholder",
        "🏡 Hình ảnh quê hương Mộ Trạch đang được bổ sung."
    );

    container.replaceChildren(fallback);

    const image = document.createElement("img");

    image.className = "hn-cover-image";

    image.alt = "Toàn cảnh quê hương Mộ Trạch hôm nay";

    image.loading = "eager";

    image.addEventListener("load", function () {

        container.replaceChildren(image);

    });

    image.src =
        "../images/hom-nay/mo-trach-hom-nay.jpg";

}

/* SU KIEN */

hnSearch.addEventListener(
    "input",
    hnRenderArticles
);

hnFilter.addEventListener(
    "change",
    hnRenderArticles
);

hnReset.addEventListener("click", function () {

    hnSearch.value = "";

    hnFilter.value = "";

    hnRenderArticles();

});

/* KHOI TAO */

hnRenderCategories();

hnRenderArticles();

hnRenderCover();

/* =====================================
   KET NOI TIN TUC SUPABASE
   VERSION 2.0
===================================== */

/* DINH DANG NGAY DANG */

function hnFormatDate(value) {

    if (!value) return "";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return "";
    }

    return new Intl.DateTimeFormat(
        "vi-VN",
        {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            timeZone: "Asia/Ho_Chi_Minh"
        }
    ).format(date);

}

/* KIEM TRA DANH MUC */

function hnGetCategory(value) {

    const valid = hnGroups.some(
        group => group.id === value
    );

    return valid ? value : "tin-tuc";

}

/* TAI BAI VIET TU SUPABASE */

async function hnLoadSupabasePosts() {

    try {

        const { data, error } = await supabase

            .from("posts")

            .select(`
                id,
                title,
                slug,
                excerpt,
                content,
                cover_image_url,
                status,
                category,
                published_at,
                created_at
            `)

            .eq("status", "published")

            .order(
                "published_at",
                {
                    ascending: false,
                    nullsFirst: false
                }
            )

            .order(
                "created_at",
                {
                    ascending: false
                }
            );

        if (error) {
            throw error;
        }

        const posts = (data || []).map(post => ({

            ten:
                post.title || "Bài viết",

            nhom:
                hnGetCategory(post.category),

            moTa:
                post.excerpt ||
                String(post.content || "")
                    .slice(0, 180),

            noiDung:
                String(post.content || "")
                    .slice(0, 350) +
                (
                    String(post.content || "").length > 350
                        ? "..."
                        : ""
                ),

            anh:
                post.cover_image_url || "",

            ngay:
                hnFormatDate(
                    post.published_at ||
                    post.created_at
                ),

            lienKet:
                "post.html?slug=" +
                encodeURIComponent(post.slug),

            tenLienKet:
                "Đọc toàn bộ bài viết"

        }));

        /* GIU LAI CAC BAI GIOI THIEU CU */

        hnArticles = [
            ...posts,
            ...hnDefaultArticles
        ];

        hnRenderArticles();

        console.log(
            "Đã tải bài viết Supabase:",
            posts.length
        );

    } catch (error) {

        console.error(
            "Lỗi tải tin tức Supabase:",
            error
        );

        hnArticles = [...hnDefaultArticles];

        hnRenderArticles();

    }

}

/* TU DONG TAI TIN KHI MO TRANG */

hnLoadSupabasePosts();
