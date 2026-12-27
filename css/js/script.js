$(document).ready(function () {

    // Mobile navigation menu
    $(".menu-toggle").on("click", function () {
        const $navLinks = $(this).closest(".navbar").find(".nav-links");
        $navLinks.toggleClass("open");

        const isExpanded = $navLinks.hasClass("open");
        $(this).attr("aria-expanded", isExpanded);
    });

    // Highlight the active navigation link
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    $(".nav-links a").each(function () {
        const linkPage = $(this).attr("href");

        if (linkPage === currentPage) {
            $(this).addClass("active");
        }
    });

    // Fallback initials if the profile image is missing or fails to load
    $(".profile-photo").on("error", function () {
        const $img = $(this);
        if ($img.data("fallbackApplied")) return;
        $img.data("fallbackApplied", true);

        const $frame = $img.closest(".profile-frame");
        if ($frame.length) {
            $frame.html('<div class="avatar-fallback">DH</div>');
        } else {
            $img.replaceWith('<div class="avatar-fallback">DH</div>');
        }
    });

    // Display the current year in the footer
    $(".current-year").text(new Date().getFullYear());

});