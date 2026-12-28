# ग्रामपंचायत तल्हारी — Pages CMS आवृत्ती (प्रारंभिक)

## या पॅकेजमध्ये काय आहे?
- `index.html` — मूळ वेबसाइटचे डिझाइन आणि विभाग कायम ठेवले आहेत.
- `.pages.yml` — Pages CMS मध्ये १७ विभाग संपादित करण्यासाठी कॉन्फिगरेशन.
- `data/sections.json` — विभागांचा HTML मजकूर; Pages CMS मधून संपादित होतो.
- `assets/placeholders/` — उपलब्ध नसलेल्या फोटो/PDF साठी तात्पुरते पर्याय.
- `assets/uploads/` — पुढे फोटो व कागदपत्रे अपलोड करण्यासाठी.

## GitHub मध्ये अपलोड
1. आधी सध्याच्या repository ची backup copy किंवा नवीन branch तयार करा.
2. या ZIP मधील सर्व फाइल्स repository च्या root मध्ये अपलोड करा. `.pages.yml` ही hidden फाइलसुद्धा root मध्ये असली पाहिजे.
3. GitHub Pages मध्ये नेहमीप्रमाणे `main` branch deploy होत आहे याची खात्री करा.
4. `https://app.pagescms.org` उघडा, GitHub ने sign in करा आणि repository निवडा.
5. Pages CMS मध्ये **वेबसाइटचे विभाग** उघडा. विभागाच्या HTML code field मध्ये बदल करून Save करा.
6. GitHub Pages चा deploy पूर्ण झाल्यावर वेबसाइट तपासा.

## महत्त्वाच्या मर्यादा
- ही पहिली CMS आवृत्ती आहे. विभागांचे मजकूर/markup HTML code editor मध्ये संपादित होतात; हे साधे Word/फॉर्मसारखे editor नाही. HTML न येणाऱ्या कर्मचाऱ्यांना थेट संपादन देण्यापूर्वी सोपे form fields बनवणे आवश्यक आहे.
- HTML मधील आवश्यक `id`, `class`, form fields आणि script-संबंधित रचना बदलल्यास वेबसाइटमधील काही सुविधा बंद पडू शकतात. आधी test branch वर तपासा.
- फोटो/PDF मूळ स्वरूपात उपलब्ध नसल्यामुळे placeholder दिसतील. मूळ फाइल्स मिळाल्यावर त्या जोडून संबंधित HTML paths बदलावे लागतील.
- Pages CMS चे media library upload files `assets/uploads/` मध्ये ठेवते. सध्याच्या placeholders च्या जागी ती आपोआप लागू होत नाहीत; योग्य विभागात image/file path जोडावा लागतो.
- तक्रार/प्रमाणपत्र फॉर्ममध्ये नागरिकांची वैयक्तिक माहिती येऊ शकते. ती सार्वजनिक GitHub JSON/HTML मध्ये साठवू नका. प्रत्यक्ष वापरापूर्वी सुरक्षित server-side form आणि privacy review आवश्यक आहे.
- Pages CMS `.pages.yml` फाइल संपादित होणाऱ्या फाइल्सचे वर्णन करते; वेबसाइट स्वतः डेटा कसा दाखवते ते `index.html` मधील loader ठरवतो.

## पुढची सुधारणा
कर्मचाऱ्यांना HTML न लिहिता शीर्षक, मजकूर, फोटो, तारीख, PDF लिंक इत्यादी स्वतंत्र फॉर्म fields मध्ये बदलता यावेत यासाठी section-by-section structured data मध्ये रूपांतर करणे आवश्यक आहे.
