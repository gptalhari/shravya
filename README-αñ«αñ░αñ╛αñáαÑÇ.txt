ग्रामपंचायत तल्हारी — फोटो आणि व्हिडिओ CMS

या पॅकमध्ये:
- फोटो गॅलरीत अनेक फोटो अपलोड करण्यासाठी image field.
- व्हिडिओसाठी YouTube लिंक किंवा व्हिडिओ फाइल अपलोड करण्याचा पर्याय.
- व्हिडिओला शीर्षक आणि ऐच्छिक कव्हर फोटो.
- फोटो assets/uploads/images मध्ये आणि व्हिडिओ assets/uploads/videos मध्ये साठवले जातील.

लागू करण्यापूर्वी:
1. GitHub Repository चा पूर्ण बॅकअप घ्या किंवा वेगळी test branch तयार करा.
2. ZIP मधील index.html, .pages.yml आणि data/site-content.json या फाइल्स योग्य त्या जागी ठेवा.
3. Repository मध्ये assets/uploads/images आणि assets/uploads/videos हे फोल्डर आपोआप तयार होतील; पहिली फाइल अपलोड केल्यावर दिसतील.
4. Pages CMS मध्ये Configuration तपासा. फोटो/व्हिडिओचे फॉर्म दिसल्यावर प्रथम test branch वर एक नमुना फोटो व छोटा व्हिडिओ तपासा.
5. सर्व तपासणी झाल्यावरच production branch मध्ये merge करा.

महत्त्वाच्या मर्यादा:
- व्हिडिओ फाइल अपलोडची मर्यादा CMS फॉर्ममध्ये 50 MB ठेवली आहे. GitHub Pages वेबसाइटमध्ये मोठ्या व्हिडिओ फाइल्समुळे repository वाढतो आणि पेज लोड मंदावू शकतो. शक्यतो YouTube लिंक वापरा; थेट अपलोड फक्त लहान क्लिपसाठी ठेवा.
- या ZIP मध्ये मूळ वेबसाइटचे सर्व फोटो, व्हिडिओ किंवा इतर assets समाविष्ट नाहीत. आधीपासून Repository मध्ये असलेल्या फाइल्स delete करू नका.
- ZIP ची रचना, JSON/YAML आणि JavaScript syntax तपासले आहेत; प्रत्यक्ष Pages CMS/GitHub Pages deployment चाचणी तुमच्या repository मध्ये करणे आवश्यक आहे.
