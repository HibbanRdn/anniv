import type { Memory } from "../types/memory";

const memoryPath = "/images/memories/";

export const memories: Memory[] = [
  {
    id: "first-photo",
    title: "Dari sini semuanya mulai terasa beda.",
    image: `${memoryPath}IMG_4280.jpeg`,
    type: "landscape",
    objectFit: "cover",
    objectPosition: "center",
    shortCaption: "Fotonya gelap, tapi momennya jelas banget.",
    story:
      "Kamu pakai hitam, aku pakai kemeja garis, terus fotonya gelap khas malam-malam. Tapi lucunya, justru dari sini aku inget semuanya mulai terasa beda.",
    dateLabel: "Awal cerita",
  },
  {
    id: "first-home-photo",
    title: "Pertama kali duduk sedekat ini.",
    image: `${memoryPath}IMG_4335.jpeg`,
    type: "portrait",
    objectFit: "cover",
    objectPosition: "center bottom",
    shortCaption: "Di teras depan sebelum ngabuburit, kamu masih sok malu-malu.",
    story:
      "Ini di teras depan rumah kamu sebelum ngabuburit. Kamu masih kaku, sok malu-malu, padahal yaa kelihatan juga saltingnya dikit haha.",
    location: "Teras depan rumah Saffa",
  },
  {
    id: "sop-beken",
    title: "First date kita, Sop Beken.",
    image: `${memoryPath}IMG_4752.jpeg`,
    type: "landscape",
    objectFit: "cover",
    objectPosition: "center",
    shortCaption: "First date, sengaja kembaran garis-garis biar lucu-lucuan.",
    story:
      "First date di Sop Beken, dan kita sengaja pakai garis-garis biar kembar lucu-lucuan. Apalagi garis-garis kan kesukaan kamu, jadi aku ikut aja biar aman haha.",
    dateLabel: "First date",
    location: "Sop Beken",
  },
  {
    id: "confession-timeless",
    title: "Hari aku memberanikan diri.",
    image: `${memoryPath}IMG_6493.jpeg`,
    type: "photobooth",
    objectFit: "contain",
    objectPosition: "center",
    shortCaption: "Timeless, denim, bunga, dan aku yang akhirnya berani juga.",
    story:
      "Aku pakai kaos garis plus denim, kamu juga denim, terus ada bunga yang ikut deg-degan. Di Timeless, akhirnya aku berani juga ngomong yang dari lama udah pengen aku bilang.",
    location: "Timeless",
  },
  {
    id: "officially-us",
    title: "Akhirnya, kita.",
    image: `${memoryPath}IMG_6885.jpeg`,
    type: "portrait",
    objectFit: "cover",
    objectPosition: "center bottom",
    shortCaption: "Next date setelah resmi, rasanya masih agak lucu: oh, kita pacaran.",
    story:
      "Ini date setelah kita resmi. Aku pakai celana hijau, kamu senyum, dan aku masih di fase, 'lah beneran nih sekarang kita?'",
    dateLabel: "Setelah resmi",
  },
  {
    id: "birthday-moment",
    title: "Hari spesial untuk orang spesial.",
    image: `${memoryPath}FullSizeRender%20(1).jpeg`,
    type: "portrait",
    objectFit: "cover",
    objectPosition: "center 72%",
    shortCaption: "Aku datang bawa kue, kamu tetap sempat ngajak selfie.",
    story:
      "Aku senang bisa datang bawa kue buat ulang tahun kamu. Nggak harus heboh, yang penting kamu tahu ada orang yang ikut senang ngerayain kamu.",
    dateLabel: "Birthday",
  },
  {
    id: "gemas-car",
    title: "Momen gemas yang nggak perlu banyak kata.",
    image: `${memoryPath}IMG_8879.jpeg`,
    type: "landscape",
    objectFit: "cover",
    objectPosition: "center",
    shortCaption: "Foto random di mobil, tapi gemesnya niat banget.",
    story:
      "Ini tuh foto yang nggak perlu dijelaskan panjang. Mukanya udah sama-sama bilang: iya, kita emang selucu itu kalau lagi random.",
  },
  {
    id: "first-valentine",
    title: "Valentine pertama kita.",
    image: `${memoryPath}IMG_1717.jpeg`,
    type: "landscape",
    objectFit: "cover",
    objectPosition: "center",
    shortCaption: "Valentine pertama, bunga, dan garis-garis kesukaan kamu.",
    story:
      "Kamu pakai garis putih-hitam sambil pegang bunga, kelihatan manis banget tanpa banyak usaha. Valentine pertama kita, sederhana, tapi aku suka.",
    dateLabel: "Valentine pertama",
  },
  {
    id: "fuggler-pink",
    title: "Big Fug pink untuk orang paling gemas.",
    image: `${memoryPath}IMG_9811.jpeg`,
    type: "landscape",
    objectFit: "cover",
    objectPosition: "center right",
    shortCaption: "Boneka pink aneh, tapi kok cocok ya buat kamu.",
    story:
      "Fuggler Big Fug pink ini emang agak aneh, tapi justru itu poinnya. Kamu meluk dia senang banget, aku jadi mikir: yaudah, cocok, sama-sama random dan gemes.",
  },
  {
    id: "lebaran-bareng",
    title: "Lebaran pertama yang akhirnya kita lewati bareng.",
    image: `${memoryPath}IMG_0880.jpeg`,
    type: "landscape",
    objectFit: "cover",
    objectPosition: "center",
    shortCaption: "Lebaran bareng, terus ke rumah Mam Iis. Aku tetap bawa unsur aneh.",
    story:
      "Lebaran bareng, terus ke rumah Mam Iis. Kamu rapi dan manis, aku malah muncul dengan kacamata plus dasi ala koboy. Ya begitulah, harus ada unsur anehnya dari aku.",
    dateLabel: "Lebaran",
    location: "Rumah Mam Iis",
  },
  {
    id: "tumbler-baru",
    title: "Hal kecil yang bikin kamu senang.",
    image: `${memoryPath}IMG_4604.jpeg`,
    type: "portrait",
    objectFit: "cover",
    objectPosition: "center",
    shortCaption: "Tumbler baru, kamu senang, aku ikut senang. Simpel.",
    story:
      "Aku suka lihat kamu senang dari hal-hal kecil kayak gini. Tumbler baru doang, tapi senyum kamu bikin aku merasa belinya jadi keputusan yang benar banget.",
  },
];
