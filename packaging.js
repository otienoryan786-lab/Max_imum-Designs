const packagingRoot = "Max_imum_Packaging_Pack/13_Packaging";

const packagingItems = [
  ["01_Business_Card_Box", "Business card box", "MaxImum_PKG01_Business_Card_Box_3D_Preview.png", "MaxImum_PKG01_Business_Card_Box_PrintFile.pdf"],
  ["02_Flyer_and_Leaflet_Mailer", "Flyer and leaflet mailer", "MaxImum_PKG02_Flyer_and_Leaflet_Mailer_Preview_Outside.png", "MaxImum_PKG02_Flyer_and_Leaflet_Mailer_PrintFile.pdf"],
  ["03_Poster_Tube_Label_and_End_Caps", "Poster tube label and end caps", "MaxImum_PKG03_Poster_Tube_Label_and_End_Caps_Preview_Outside.png", "MaxImum_PKG03_Poster_Tube_Label_and_End_Caps_PrintFile.pdf"],
  ["04_Menu_and_Brochure_Folder", "Menu and brochure folder", "MaxImum_PKG04_Menu_and_Brochure_Folder_Preview_Outside.png", "MaxImum_PKG04_Menu_and_Brochure_Folder_PrintFile.pdf"],
  ["05_Booklet_and_Catalogue_Sleeve", "Booklet and catalogue sleeve", "MaxImum_PKG05_Booklet_and_Catalogue_Sleeve_Preview_Outside.png", "MaxImum_PKG05_Booklet_and_Catalogue_Sleeve_PrintFile.pdf"],
  ["06_Stationery_Suite_Box", "Stationery suite box", "MaxImum_PKG06_Stationery_Suite_Box_3D_Preview.png", "MaxImum_PKG06_Stationery_Suite_Box_PrintFile.pdf"],
  ["07_Certificate_Holder", "Certificate holder", "MaxImum_PKG07_Certificate_Holder_Preview_Outside.png", "MaxImum_PKG07_Certificate_Holder_PrintFile.pdf"],
  ["08_T_shirt_and_Merch_Box", "T-shirt and merch box", "MaxImum_PKG08_T_shirt_and_Merch_Box_3D_Preview.png", "MaxImum_PKG08_T_shirt_and_Merch_Box_PrintFile.pdf"],
  ["09_Merch_Hang_Tag", "Merch hang tag", "MaxImum_PKG09_Merch_Hang_Tag_Preview_Outside.png", "MaxImum_PKG09_Merch_Hang_Tag_PrintFile.pdf"],
  ["10_Sticker_Pouch_Header_Card", "Sticker pouch header card", "MaxImum_PKG10_Sticker_Pouch_Header_Card_Preview_Outside.png", "MaxImum_PKG10_Sticker_Pouch_Header_Card_PrintFile.pdf"],
  ["11_Invitation_Envelope", "Invitation envelope", "MaxImum_PKG11_Invitation_Envelope_Preview_Outside.png", "MaxImum_PKG11_Invitation_Envelope_PrintFile.pdf"],
  ["12_Roll_up_Banner_Carton_Label", "Roll-up banner carton label", "MaxImum_PKG12_Roll_up_Banner_Carton_Label_Preview_Outside.png", "MaxImum_PKG12_Roll_up_Banner_Carton_Label_PrintFile.pdf"],
  ["13_Brand_Kit_Gift_Box", "Brand kit gift box", "MaxImum_PKG13_Brand_Kit_Gift_Box_3D_Preview.png", "MaxImum_PKG13_Brand_Kit_Gift_Box_PrintFile.pdf"],
  ["14_Shipping_Mailer_Box", "Shipping mailer box", "MaxImum_PKG14_Shipping_Mailer_Box_3D_Preview.png", "MaxImum_PKG14_Shipping_Mailer_Box_PrintFile.pdf"],
  ["15_Thank_You_Insert_Card_A6", "Thank-you insert card A6", "MaxImum_PKG15_Thank_You_Insert_Card_A6_Preview_Outside.png", "MaxImum_PKG15_Thank_You_Insert_Card_A6_PrintFile.pdf"],
  ["16_Seal_Sticker_Sheet", "Seal sticker sheet", "MaxImum_PKG16_Seal_Sticker_Sheet_Preview_Outside.png", "MaxImum_PKG16_Seal_Sticker_Sheet_PrintFile.pdf"],
  ["17_Tissue_Paper", "Tissue paper", "MaxImum_PKG17_Tissue_Paper_Preview_Outside.png", "MaxImum_PKG17_Tissue_Paper_PrintFile.pdf"],
  ["18_Packing_Tape", "Packing tape", "MaxImum_PKG18_Packing_Tape_Preview_Outside.png", "MaxImum_PKG18_Packing_Tape_PrintFile.pdf"]
];

const grid = document.getElementById("packaging-grid");

for (const [folder, title, preview, printPdf] of packagingItems) {
  const base = `${packagingRoot}/${folder}`;
  const card = document.createElement("article");
  card.className = "pcard packaging-card";
  card.innerHTML = `
    <a href="${base}/${preview}" target="_blank" rel="noopener">
      <img src="${base}/${preview}" alt="${title} packaging preview" loading="lazy">
    </a>
    <div class="pb">
      <h3>${title}</h3>
      <p><a class="download-link" href="${base}/${printPdf}" download>Download print PDF</a></p>
    </div>`;
  grid.appendChild(card);
}
