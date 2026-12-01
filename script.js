document.addEventListener("DOMContentLoaded", () => {
  const pageLoader = document.getElementById("pageLoader");
  if (pageLoader) {
    const startedAt = performance.now();
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minimumDisplayTime = prefersReducedMotion ? 250 : 900;
    let hideScheduled = false;

    const hidePageLoader = () => {
      if (hideScheduled) return;
      hideScheduled = true;

      const remainingTime = Math.max(0, minimumDisplayTime - (performance.now() - startedAt));
      window.setTimeout(() => {
        pageLoader.classList.add("is-hidden");
        pageLoader.setAttribute("aria-hidden", "true");
        window.setTimeout(() => pageLoader.remove(), 450);
      }, remainingTime);
    };

    if (document.readyState === "complete") {
      hidePageLoader();
    } else {
      window.addEventListener("load", hidePageLoader, { once: true });
    }

    window.setTimeout(hidePageLoader, 3000);
  }

  const mainNavbar = document.getElementById("mainNavbar");
  const copyToastEl = document.getElementById("copyToast");
  const copyToastBody = document.getElementById("copyToastBody");
  const psbForm = document.getElementById("psbForm");
  const formError = document.getElementById("formError");

  // Tutup navbar mobile otomatis saat link navigasi diklik
  if (mainNavbar) {
    mainNavbar.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (mainNavbar.classList.contains("show") && window.bootstrap?.Collapse) {
          const bsCollapse = bootstrap.Collapse.getOrCreateInstance(mainNavbar);
          bsCollapse.hide();
        }
      });
    });
  }

  function showToast(message) {
    if (!copyToastEl || !copyToastBody) return;
    copyToastBody.textContent = message;

    if (window.bootstrap?.Toast) {
      const toast = bootstrap.Toast.getOrCreateInstance(copyToastEl, { delay: 2200 });
      toast.show();
    }
  }

  // Tombol salin NSPP & alamat
  document.querySelectorAll(".copy-btn").forEach((button) => {
    button.addEventListener("click", async () => {
      const textToCopy = button.getAttribute("data-copy");
      if (!textToCopy) return;

      try {
        await navigator.clipboard.writeText(textToCopy);
        showToast("Berhasil disalin ke clipboard");
      } catch {
        const tempInput = document.createElement("textarea");
        tempInput.value = textToCopy;
        tempInput.setAttribute("readonly", "");
        tempInput.style.position = "absolute";
        tempInput.style.left = "-9999px";
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
        showToast("Berhasil disalin ke clipboard");
      }
    });
  });

  // Form pendaftaran WhatsApp
  if (psbForm) {
    psbForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const namaSantri = document.getElementById("namaSantri").value.trim();
      const asrama = document.getElementById("asrama").value;
      const jenjang = document.getElementById("jenjang").value;
      const asalDaerah = document.getElementById("asalDaerah").value.trim();
      const panitiaRaw = document.getElementById("panitia").value;

      if (!namaSantri) {
        formError.textContent = "Mohon isi nama lengkap calon santri terlebih dahulu.";
        formError.classList.remove("d-none");
        document.getElementById("namaSantri").focus();
        return;
      }

      formError.classList.add("d-none");

      const [phone, panitiaName] = panitiaRaw.split("|");
      const lines = [
        `Assalamu'alaikum ${panitiaName},`,
        "Saya ingin mendaftarkan / berkonsultasi mengenai Penerimaan Santri Baru Ponpes As-Sidiq Al-Hasanah (TA 2026/2027):",
        "",
        `*Nama Calon Santri:* ${namaSantri}`,
        `*Program Asrama:* ${asrama}`,
        `*Pilihan Pendidikan:* ${jenjang}`,
      ];

      if (asalDaerah) {
        lines.push(`*Asal Daerah:* ${asalDaerah}`);
      }

      lines.push("", "Mohon informasi langkah selanjutnya. Terima kasih.");

      const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(lines.join("\n"))}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }
});
