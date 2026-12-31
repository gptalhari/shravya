तल्हारी ग्रामपंचायत — Pages CMS दुरुस्ती पॅकेज

समाविष्ट फाइल्स:
- index.html — CMS मधील मजकूर, सूचना, प्रकल्प, योजना, फोटो व व्हिडिओ वेबसाइटवर दाखवण्यासाठी दुरुस्त केलेली फाइल
- .pages.yml — Pages CMS फॉर्म सेटिंग
- data/site-content.json — CMS मधील संपादनयोग्य माहिती
- data/sections.json — आधीच्या वेबसाइटचे विभाग; मूळ रचना कायम ठेवलेली

काय दुरुस्त केले:
आधी दोन्ही CMS loader HTML मधील संबंधित विभाग तयार होण्याआधी चालत होते. त्यामुळे ते DOM घटक शोधू शकत नव्हते. आता loaders सर्व HTML तयार झाल्यानंतर चालतात. फोटो आणि YouTube/व्हिडिओ फाइल्स दाखवण्यासाठी gallery renderer जोडला आहे.

GitHub Demo वर वापरण्याची पद्धत:
1. आधी सध्याच्या Demo repository चा backup/commit ठेवा.
2. ZIP extract करा.
3. index.html, .pages.yml, data/site-content.json आणि data/sections.json या फाइल्स त्याच path वर replace करा.
4. GitHub वर commit करा. Pages CMS मध्ये केलेले पुढील बदलही commit/publish करा.
5. GitHub Pages deploy पूर्ण झाल्यावर वेबसाइट hard refresh करून तपासा.

महत्त्वाच्या नोंदी:
- JSON, YAML आणि CMS loader JavaScript syntax तपासले आहेत. प्रत्यक्ष Pages CMS/GitHub Pages वर live test केलेला नाही.
- मूळ repository मधील assets फोल्डर delete करू नका. या ZIP मध्ये सर्व मूळ फोटो/PDF assets नाहीत.
- अपलोड केलेल्या फोटो/व्हिडिओंच्या फाइल्स repository मध्ये commit झाल्या पाहिजेत. मोठ्या व्हिडिओंसाठी YouTube लिंक वापरणे अधिक योग्य.
- विद्यमान तक्रार फॉर्म व इतर मूळ वेबसाइट फाइल्स या पॅकेजमध्ये बदललेल्या नाहीत.
