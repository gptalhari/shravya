तल्हारी ग्रामपंचायत वेबसाइट — CMS सुधारित पॅकेज

या पॅकेजमधील बदल:
1. गाव एक दृष्टिक्षेपात (त्वरित माहिती) आता data/site-content.json मधील villageFacts मधून दाखवली जाते.
2. Pages CMS मध्ये villageFacts साठी आकडा/मूल्य आणि माहितीचे शीर्षक बदलता येते.
3. छायाचित्र गॅलरीत आता CMS मधील galleryPhotos यादीच दाखवली जाते. जुन्या hard-coded फोटो यादीमुळे होणारी duplicate/अवांछित नोंद काढली आहे.
4. गॅलरी फोटो object-fit: contain वापरतात, त्यामुळे पूर्ण फोटो दिसतो आणि शीर्षक फोटोखाली राहते.
5. व्हिडिओ गॅलरी CMS मधील YouTube URL किंवा अपलोड केलेल्या videoFile वरून चालते.

GitHub मध्ये वापरताना:
- index.html, .pages.yml आणि data/site-content.json या फाइल्स replace करा.
- data/sections.json देखील पॅकेजमधील आवृत्तीने replace करा.
- आधीच्या assets फोल्डरमधील इतर फाइल्स/placeholder फोल्डर हटवू नका.
- Commit करून GitHub Pages build पूर्ण होऊ द्या; नंतर Ctrl+Shift+R करा.

महत्त्वाची मर्यादा — फोटो फाइल Delete:
site-content.json मधून galleryPhotos मधील नोंद काढल्याने वेबसाइटवरून फोटो लपतो; पण GitHub repository मधील assets/uploads/images मधील मूळ फाइल आपोआप delete होत नाही. Pages CMS च्या Media व्यवस्थापनातून मूळ फाइल स्वतंत्रपणे delete/commit करावी लागते. केवळ browser-side JavaScript ने GitHub फाइल delete करणे सुरक्षित किंवा शक्य नाही. इतर पानांवर वापरलेली फाइल चुकून delete होऊ नये म्हणून ही क्रिया वेगळी ठेवली आहे.

तपासणी:
- JSON parse तपासले.
- YAML parse तपासले.
- JavaScript बदलांचे syntax तपासले (index.html मधील embedded standalone weather document मध्ये nested script text असल्यामुळे संपूर्ण HTML ला एकत्र node --check करणे लागू होत नाही).
- Pages CMS live login/publish आणि प्रत्यक्ष GitHub Pages browser test केलेला नाही.
