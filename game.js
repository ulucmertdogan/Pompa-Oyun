
{
const $=id=>document.getElementById(id);
let LANG='en';try{LANG=localStorage.getItem('pompaLang')||((navigator.language||'').toLowerCase().startsWith('tr')?'tr':'en');}catch(e){}
const TRD={"Diesel engine makers report record backlogs": "Dizel motor üreticilerinde rekor sipariş birikimi", "Emission rules squeeze diesel engine sales": "Emisyon kuralları dizel motor satışlarını sıkıştırıyor", "Drought pushes cities to invest in water networks": "Kuraklık belediyeleri su şebekesi yatırımına itiyor", "Water tariffs frozen by regulators": "Su tarifeleri düzenleyici tarafından donduruldu", "Government announces a hospital building program": "Hükümet yeni hastane yapım programı açıkladı", "Hospital project delayed by permits": "Hastane projesi izinler yüzünden gecikti", "Cloud demand slows for a quarter": "Bulut talebi bu çeyrekte yavaşladı", "AI boom: new data centers everywhere": "Yapay zekâ patlaması: her yerde yeni veri merkezleri", "Air traffic recovers, airports expand terminals": "Hava trafiği toparlandı, havalimanları terminal büyütüyor", "Copper prices spike": "Bakır fiyatları fırladı", "Copper prices cool down": "Bakır fiyatları soğudu", "Sandoria finds a new gas field": "Kumistan'da yeni doğalgaz sahası bulundu", "Heat wave in Frostavia: cooling demand soars": "Buzdiyar'da sıcak hava dalgası: soğutma talebi patladı", "New version ready · Reload": "Yeni sürüm hazır · Yenile", "Details": "Ayrıntılar", "Finish": "Bitiş", "Due": "Termin", "Tap to skip": "Geçmek için dokun", "Pump factory": "Pompa fabrikası", "Municipal water network": "Belediye su şebekesi", "Town water supply": "İlçe su temini", "City hospital": "Şehir hastanesi", "Children's hospital": "Çocuk hastanesi", "University hospital": "Üniversite hastanesi", "Data center": "Veri merkezi", "Cloud campus": "Bulut kampüsü", "Airport terminal": "Havalimanı terminali", "Cargo airport": "Kargo havalimanı", "Hooray": "Yaşasın", "More": "Daha fazla", "Acceptance test": "Kabul testi", "Waiting for the diesel engine": "Dizel motor bekleniyor", "Delivery": "Teslim", "Late!": "Gecikti!", "New offer": "Yeni teklif", "Open": "Aç", "Upgrade": "Yükselt", "Build pumps!": "Pompa üret!", "⤢ All": "⤢ Tümü", "🔍 Zoom": "🔍 Yakın", "Build pump": "Pompa üret", "Buy:": "Al:", "Depts": "Üretim", "Factory": "Fabrika", "Staff": "Ekip", "Pumps": "Pompalar", "Style": "Stil", "Badges": "Rozet", "IPO": "Borsa", "Great": "Süper", "OK": "Tamam", "Order": "Sipariş", "Reward": "Ödül", "Reset game": "Oyunu sıfırla", "Team morale": "Ekip morali", "Today's tasks": "Bugünün görevleri", "Trade Fair": "Fuar", "The trade fair is open!": "Fuar açıldı!", "Tap customers at your booth for big deals.": "Standındaki müşterilere dokun, büyük anlaşmalar yap.", "Join the fair": "Fuara katıl", "Tap the customers. Avoid the rival's spies in sunglasses!": "Müşterilere dokun. Güneş gözlüklü rakip casuslardan uzak dur!", "Welcome!": "Hoş geldin!", "Workshop": "Atölye", "Factory": "Fabrika", "Regional Plant": "Bölge Fabrikası", "National Leader": "Türkiye Lideri", "Global Giant": "Dünya Devi", "Pumpz Inc.": "Pumpz A.Ş.", "Mr. Erol": "Erol Bey", "Next": "İleri", "Close": "Kapat", "You made it to the top!": "Zirvedesin!", "Happy staff (80%+) build 25% faster. Morale slowly drops but never below 50%.": "Mutlu ekip (%80 ve üstü) %25 daha hızlı üretir. Moral yavaşça düşer ama %50'nin altına inmez.", "The factory keeps running while the app is closed (up to 8 hours, 24 with IT Metin).": "Uygulama kapalıyken de fabrika çalışır (en fazla 8 saat, IT Metin ile 24 saat).", "Locked": "Kilitli", "Hired": "İşe alındı", "In production": "Üretimde", "Placed": "Yerleşti", "In the yard": "Bahçede", "Decorates the factory scene": "Fabrika sahnesini süsler", "Claim": "Al", "Claimed": "Alındı", "Done": "Bitti", "Free": "Ücretsiz", "Sound: on": "Ses: açık", "Sound: off": "Ses: kapalı", "Music: on": "Müzik: açık", "Music: off": "Müzik: kapalı", "Ambience: on": "Ortam: açık", "Ambience: off": "Ortam: kapalı", "Are you sure? All progress will be lost. Tap again.": "Emin misin? Tüm ilerleme silinir. Tekrar dokun.", "Mr. Erol's wardrobe": "Erol Bey'in gardırobu", "Hat": "Şapka", "Glasses": "Gözlük", "Suit": "Takım elbise", "Factory yard": "Fabrika bahçesi", "each item +3% production": "her biri +%3 üretim", "Story so far": "Hikâye", "Replay any chapter you've unlocked.": "Açtığın bölümleri tekrar izleyebilirsin.", "Finish all 3 for a bonus investor (+10% production forever).": "Üçünü de bitir, bonus yatırımcı kazan (kalıcı +%10 üretim).", "Investors": "Yatırımcılar", "New investors if you IPO now": "Şimdi halka arz edersen", "needs ₺4B earned this run": "bu turda ₺4 Mr kazanç gerekir", "Go public: you sell the company to investors and start again from the workshop. You lose money, departments, staff and products, but keep badges, daily streak and all investors. Each investor adds +10% to all production forever.": "Halka arz: Şirketi yatırımcılara satıp atölyeden yeniden başlarsın. Para, departmanlar, çalışanlar ve ürünler sıfırlanır; rozetler, günlük seri ve tüm yatırımcılar kalır. Her yatırımcı tüm üretime kalıcı +%10 ekler.", "Mr. Erol: \"An IPO! I don't know what it stands for, but I'm ringing the bell.\"": "Erol Bey: \"Halka arz! Ne demek bilmiyorum ama zili ben çalacağım.\"", "Sure? Tap again to go public": "Emin misin? Halka arz için tekrar dokun", "Each new product raises your sale price and goes on display.": "Her yeni ürün satış fiyatını artırır ve vitrine çıkar.", "The trade fair is open! Join below the factory.": "Fuar açıldı! Fabrikanın altından katıl.", "Thanks!": "Teşekkürler!", "Thanks, Metin": "Sağ ol Metin", "Collect": "Topla", "Nice": "Güzel", "Noted": "Not aldım", "Lovely": "Harika", "Hooray": "Yaşasın", "Okay": "Olur", "Of course": "Tabii", "Welcome": "Hoş geldin", "Awesome": "Harika", "Awesome!": "Harika!", "Okay...": "Peki...", "Congrats(!)": "Tebrikler(!)", "Shhh...": "Şşş...", "Bravo": "Bravo", "Let's go": "Başlayalım", "Foundry": "Döküm", "Casting casings and impellers": "Gövde ve çark dökümü", "Machining": "Talaşlı İmalat", "Lathes and milling machines": "Torna ve freze tezgâhları", "Assembly Line": "Montaj Hattı", "Motor meets pump": "Motor ve pompa birleşir", "Test Bench": "Test Standı", "Pressure and flow testing": "Basınç ve debi testleri", "Shipping": "Sevkiyat", "The truck fleet hits the road": "Tır filosu yola çıkar", "Global Dealer Network": "Global Bayi Ağı", "Sales on five continents": "Beş kıtada satış", "Foreman Rıza": "Ustabaşı Rıza", "Tap power ×5": "Dokunuş gücü ×5", "Test Engineer Selin": "Test Mühendisi Selin", "All production ×1.5": "Tüm üretim ×1,5", "Sales Rep Burak": "Satışçı Burak", "Pump sale price ×1.5": "Pompa satış fiyatı ×1,5", "Accountant Gülten": "Muhasebeci Gülten", "Offline earnings 50% → 100%": "Çevrimdışı kazanç %50 → %100", "R&D Engineer Kaan": "Ar-Ge Mühendisi Kaan", "All production ×2": "Tüm üretim ×2", "Export Manager Deniz": "İhracat Müdürü Deniz", "Sale price ×2": "Satış fiyatı ×2", "Keeps the servers up: offline earnings last 24 hours instead of 8": "Sunucuları ayakta tutar: çevrimdışı kazanç 8 yerine 24 saat sürer", "Company lawyer. Airtight contracts: order rewards ×2": "Şirket avukatı. Sağlam sözleşmeler: sipariş ödülleri ×2", "Horizontal Centrifugal Pump": "Yatay Santrifüj Pompa", "Your first product. It all started here.": "İlk ürünün. Her şey bununla başladı.", "Vertical Inline Pump": "Dikey Inline Pompa", "Sale price ×1.5": "Satış fiyatı ×1,5", "Electric Fire Pump Set": "Elektrik Motorlu Yangın Pompa Seti", "Diesel Fire Pump Set": "Dizel Motorlu Yangın Pompa Seti", "Submersible Pump": "Dalgıç Pompa", "Vertical Turbine Pump": "Dikey Türbin Pompa", "Sale price ×2.5": "Satış fiyatı ×2,5", "Smart IoT Pump": "Akıllı IoT Pompa", "Flower beds": "Çiçeklik", "Shade tree": "Gölgelik ağaç", "Company flag": "Şirket bayrağı", "Fountain": "Fıskiye", "Delivery truck": "Teslimat kamyonu", "Solar roof": "Güneş paneli çatı", "Golden Erol statue": "Altın Erol heykeli", "No hat": "Şapka yok", "Hard hat": "Baret", "Fez": "Fes", "Top hat": "Silindir şapka", "No glasses": "Gözlük yok", "Round glasses": "Yuvarlak gözlük", "Sunglasses": "Güneş gözlüğü", "Navy suit": "Lacivert takım", "Green suit": "Yeşil takım", "Grey suit": "Gri takım", "White suit": "Beyaz takım", "Earn 3 badges": "3 rozet kazan", "Earn 5 badges": "5 rozet kazan", "Earn 8 badges": "8 rozet kazan", "Earn 10 badges": "10 rozet kazan", "15 deals at one fair": "Bir fuarda 15 anlaşma", "Finish 5 daily tasks": "5 günlük görev bitir", "Do your first IPO": "İlk halka arzını yap", "Do 3 IPOs": "3 halka arz yap", "Tea break": "Çay molası", "Team lunch": "Ekip yemeği", "Company picnic": "Şirket pikniği", "Tea for everyone! I made it myself. Well, the machine did.": "Herkese çay! Kendim demledim. Yani makine demledi.", "Lunch is on the company! I ordered extra köfte for me.": "Yemekler şirketten! Kendime ekstra köfte söyledim.", "Picnic time! I brought my famous potato salad. Nobody asked, but here it is.": "Piknik zamanı! Meşhur patates salatamı getirdim. Kimse istemedi ama işte burada.", "Join a trade fair": "Bir fuara katıl", "First pump": "İlk pompa", "Build your first pump": "İlk pompanı üret", "Mass production": "Seri üretim", "Build 1,000 pumps": "1.000 pompa üret", "Pump waterfall": "Pompa şelalesi", "Build 100K pumps": "100 bin pompa üret", "Pump ocean": "Pompa okyanusu", "Build 10M pumps": "10 milyon pompa üret", "Tap master": "Dokunma ustası", "Tap 500 times": "500 kez dokun", "First delivery": "İlk teslimat", "Complete 1 order": "1 sipariş yetiştir", "Order monster": "Sipariş canavarı", "Complete 10 orders": "10 sipariş yetiştir", "Erol's buddy": "Erol'un dostu", "Tap Mr. Erol 20 times": "Erol Bey'e 20 kez dokun", "Millionaire": "Milyoner", "Earn ₺1M in total": "Toplam ₺1 Mn kazan", "Full team": "Tam kadro", "Hire all staff": "Tüm çalışanları işe al", "Full catalog": "Ürün yelpazesi", "Unlock every product": "Tüm ürünleri aç", "Loyal employee": "Sadık çalışan", "Open 7 daily gifts": "Günlük hediyeden 7 kutu aç", "Global giant": "Dünya devi", "Reach the final stage": "Son aşamaya ulaş", "Gone public": "Halka açıldın", "Complete your first IPO": "İlk halka arzını tamamla", "Fair star": "Fuar yıldızı", "Close 25 deals in one fair": "Bir fuarda 25 anlaşma yap", "Task master": "Görev ustası", "Complete 10 daily tasks": "10 günlük görev tamamla", "Happy team": "Mutlu ekip", "Reach 100% morale": "%100 morale ulaş", "Hotel project": "Otel projesi", "Hospital": "Hastane", "Shopping mall": "Alışveriş merkezi", "Airport": "Havalimanı", "Stadium": "Stadyum", "Data center": "Veri merkezi", "Logistics warehouse": "Lojistik deposu", "University campus": "Üniversite kampüsü", "I'm not a boss, I'm a visionary.": "Ben patron değilim, ben bir vizyonerim.", "Pumps push water, Erol pushes profits!": "Pompa suyu basar, Erol kârı!", "This meeting could have been an email. But it wasn't.": "Bu toplantı bir e-posta olabilirdi. Ama olmadı.", "There's no 'I' in team. There's no 'I' in 'Erol' either. Coincidence? I think not.": "Takımda \"ben\" yok. \"Erol\"da da yok. Tesadüf mü? Hiç sanmıyorum.", "I feel so productive today. Let's take a coffee break.": "Bugün çok verimliyim. Hadi kahve molası verelim.", "Like my tie? A gift for the world's best boss. From me.": "Kravatımı beğendin mi? Dünyanın en iyi patronuna hediye. Benden.", "Pressure? I shine under pressure. Just ask our pumps!": "Basınç mı? Ben basınç altında parlarım. Pompalarımıza sor!", "I played golf with a client and landed a big deal!": "Bir müşteriyle golf oynadım, büyük iş kaptım!", "I held a motivation meeting! Everyone works twice as fast for 30 seconds.": "Motivasyon toplantısı yaptım! Herkes 30 saniye iki kat hızlı.", "I bought cake for everyone! You pay the bill, but production is ×3 for 20 seconds.": "Herkese pasta aldım! Hesabı sen ödüyorsun ama 20 saniye üretim ×3.", "I bought myself a \"World's Best Boss\" trophy. Celebration bonus!": "Kendime \"Dünyanın En İyi Patronu\" kupası aldım. Kutlama ikramiyesi!", "I accidentally added an extra zero to the price list. Nobody noticed!": "Yanlışlıkla fiyat listesine bir sıfır fazla yazdım. Kimse fark etmedi!", "IT Metin: \"Have you tried turning the factory off and on again?\" It worked! Production ×2 for 30 seconds.": "IT Metin: \"Fabrikayı kapatıp açmayı denediniz mi?\" İşe yaradı! 30 saniye üretim ×2.", "IT Metin fixed the sales website. Orders are pouring in!": "IT Metin satış sitesini düzeltti. Siparişler yağıyor!", "Loveyar Begüm, our lawyer, found a late-payment clause. The client pays a penalty to us!": "Avukatımız Loveyar Begüm bir gecikme maddesi buldu. Müşteri bize ceza ödüyor!", "Loveyar Begüm: \"Mr. Erol, you cannot sign contracts with a crayon.\" Fair point.": "Loveyar Begüm: \"Erol Bey, sözleşmeler pastel boyayla imzalanmaz.\" Haklı.", "Our first department is open! Now we build pumps even while I nap.": "İlk departmanımız açıldı! Artık ben kestirirken bile pompa üretiyoruz.", "Legendary! I handed out all my business cards. Twice.": "Efsane! Bütün kartvizitlerimi dağıttım. İki kere.", "Great job! I mostly stood near the free coffee.": "Harika iş! Ben çoğunlukla bedava kahvenin yanında durdum.", "Not bad. Next year we bring a bigger banner.": "Fena değil. Seneye daha büyük bir afiş getiririz.", "Welcome to Pumpz Inc.!": "Pumpz A.Ş.'ye hoş geldin!", "Mr. Erol: \"I'm the general manager, and you are... the person who runs the factory. Tap the factory, build pumps, open departments. I'll handle morale!\"": "Erol Bey: \"Ben genel müdürüm, sen de... fabrikayı yöneten kişisin. Fabrikaya dokun, pompa üret, departman aç. Moral işi bende!\"", "Mr. Erol: \"I told you so! I built this company. You helped a little too.\"": "Erol Bey: \"Size söylemiştim! Bu şirketi ben kurdum. Siz de biraz yardım ettiniz.\"", "All tasks done!": "Bütün görevler tamam!", "You earned a bonus investor: +10% production forever. Mr. Erol: \"I always said you were my best employee. Today, at least.\"": "Bonus yatırımcı kazandın: kalıcı +%10 üretim. Erol Bey: \"Hep söylerdim, en iyi çalışanım sensin. En azından bugün.\"", "Pumpz is public!": "Pumpz halka açıldı!", "New: Staff! Hire people to boost the factory.": "Yeni: Ekip! Fabrikayı hızlandıracak çalışanlar al.", "New: Daily tasks! Finish all 3 for a bonus investor.": "Yeni: Günlük görevler! Üçünü bitir, bonus yatırımcı kazan.", "New: Team morale! Happy staff build 25% faster.": "Yeni: Ekip morali! Mutlu ekip %25 daha hızlı üretir.", "New: Products! Fancier pumps sell for more.": "Yeni: Pompalar! Gelişmiş pompalar daha pahalıya satılır.", "New: Style! Dress up Mr. Erol and decorate the yard.": "Yeni: Stil! Erol Bey'i giydir, bahçeyi süsle.", "New: Trade fairs! One opens every few minutes.": "Yeni: Fuarlar! Birkaç dakikada bir fuar açılır.", "New: IPO! Sell to investors for permanent bonuses.": "Yeni: Borsa! Şirketi yatırımcılara sat, kalıcı bonus kazan.", "A Workshop and a Dream": "Bir Atölye ve Bir Hayal", "The First Big Customer": "İlk Büyük Müşteri", "Red Means Serious": "Kırmızı Ciddiyettir", "Enter IT Metin": "IT Metin Sahneye Çıkıyor", "The Rival Appears": "Rakip Ortaya Çıkıyor", "Counsel Has Arrived": "Avukat Geldi", "Pumps Across the Country": "Ülkenin Dört Bir Yanında", "Ringing the Bell": "Gong Vakti", "The World's Best Boss?": "Dünyanın En İyi Patronu?", "This dusty workshop was my grandfather's. He built one pump a week.": "Bu tozlu atölye dedemdendi. Haftada bir pompa yapardı.", "We will build a hundred! ...A day. Maybe. Let's start with one.": "Biz yüz tane yapacağız! ...Günde. Belki. Önce bir taneyle başlayalım.", "Rule one at Pumpz: pumps are green. Except fire pumps, those are red. Rule two: there are only two rules.": "Pumpz'da birinci kural: Pompalar yeşildir. Yangın pompaları hariç, onlar kırmızı. İkinci kural: Sadece iki kural var.", "A hotel chain called! They want pumps for twelve hotels!": "Bir otel zinciri aradı! On iki otel için pompa istiyorlar!", "I said yes before asking the price. That's called leadership.": "Fiyatı sormadan evet dedim. Buna liderlik denir.", "Boss, we have two machines and one of them is the coffee maker.": "Patron, iki makinemiz var ve biri çay makinesi.", "Then we buy more machines. The coffee maker stays.": "O zaman makine alırız. Çay makinesi kalıyor.", "Our first fire pump set! Red, because firefighters like red.": "İlk yangın pompa setimiz! Kırmızı, çünkü itfaiyeciler kırmızıyı sever.", "It passed the pressure test on the first try.": "Basınç testini ilk denemede geçti.", "I knew it would. I was standing right next to it, being supportive.": "Geçeceğini biliyordum. Hemen yanında durup destek veriyordum.", "Who set the admin password to 'erol123'?": "Admin şifresini 'erol123' kim yaptı?", "Nobody. Also it's 'erol1234' now. Much safer.": "Kimse. Ayrıca artık 'erol1234'. Çok daha güvenli.", "...I'm resetting everything.": "...Her şeyi sıfırlıyorum.", "A rival company copied our booth at the fair! Same tie, same mustache!": "Rakip firma fuarda standımızı kopyalamış! Aynı kravat, aynı bıyık!", "Fine, mustaches are common. But the TIE!": "Tamam, bıyık herkeste var. Ama KRAVAT!", "We beat them the honest way: better pumps and more coffee.": "Onları dürüstçe yeneceğiz: daha iyi pompalar ve daha çok kahve.", "Mr. Erol, I reviewed our contracts. One of them is written on a napkin.": "Erol Bey, sözleşmelerimizi inceledim. Biri peçeteye yazılmış.", "That was a very official napkin.": "O çok resmi bir peçeteydi.", "From now on every deal goes through me. Every. Single. One.": "Bundan sonra her anlaşma benden geçecek. Her. Biri.", "...Can I still sign the birthday cards?": "...Doğum günü kartlarını yine ben imzalayabilir miyim?", "Those too.": "Onlar da benden geçecek.", "Every city has a Pumpz now. Even the one with no water. They use it for decoration.": "Artık her şehirde bir Pumpz var. Suyu olmayanında bile. Süs olarak kullanıyorlar.", "Our order book is full for six months.": "Sipariş defterimiz altı ay dolu.", "And the servers survived. Barely.": "Sunucular da hayatta kaldı. Zar zor.", "Team, I'm proud of you. Lunch is on the company! Begüm, is that legal?": "Ekip, sizinle gurur duyuyorum. Yemek şirketten! Begüm, bu yasal mı?", "Yes, Mr. Erol.": "Evet, Erol Bey.", "I rang the stock exchange bell! Then I rang it again. They asked me to stop.": "Borsada gongu çaldım! Sonra bir daha çaldım. Durmamı rica ettiler.", "The investors want us to start fresh and grow even bigger.": "Yatırımcılar sıfırdan başlayıp daha da büyümemizi istiyor.", "Back to the workshop! I missed the smell of cast iron.": "Atölyeye dönüyoruz! Dökme demir kokusunu özlemiştim.", "Pumps on five continents. And maybe, just maybe, a statue of me.": "Beş kıtada pompalarımız var. Ve belki, ama belki, benim bir heykelim.", "No statues without a permit, Mr. Erol.": "İzinsiz heykel olmaz, Erol Bey.", "I already 3D-printed one. Small, though.": "Ben 3D yazıcıdan bir tane bastım bile. Biraz küçük ama.", "The real treasure was the team we built along the way. And the money. Mostly the team!": "Asıl hazine yol boyunca kurduğumuz ekipti. Bir de para. Ama en çok ekip!", "The end? No! Keep growing. I'll be in my office. Napping. Strategically.": "Son mu? Hayır! Büyümeye devam. Ben ofisimdeyim. Kestiriyorum. Stratejik olarak.", "Export progress": "İlerlemeyi dışa aktar", "Import progress": "İlerlemeyi içe aktar", "Copy": "Kopyala", "Load": "Yükle", "Copied! Now open the other version and tap Import progress.": "Kopyalandı! Şimdi diğer sürümü açıp \"İlerlemeyi içe aktar\"a dokun.", "Select the text above and copy it.": "Yukarıdaki yazıyı seçip kopyala.", "Paste your save code above, then tap Load.": "Kayıt kodunu yukarıya yapıştır, sonra Yükle'ye dokun.", "That code did not work. Check that you copied all of it.": "Bu kod çalışmadı. Tamamını kopyaladığından emin ol.", "Bank loan": "Banka kredisi", "Broken": "Arızalı", "Restructuring!": "Yeniden yapılanma!", "The bank stepped in: debt cleared, but every department lost 20% of its levels. Mr. Erol: \"A minor setback. I have already forgotten it.\"": "Banka devreye girdi: borç silindi ama her departman seviyelerinin %20'sini kaybetti. Erol Bey: \"Ufak bir aksilik. Ben çoktan unuttum bile.\"", "Out of debt! The bank loan is paid off.": "Borçtan kurtuldun! Banka kredisi kapandı.", "Go get them": "Yakala onları", "Ugh": "Off", "Repair": "Tamir et", "Repaired": "Tamir edildi", "I will fix it": "Hallederim", "Pay": "Öde", "The workers are on strike over coffee quality! Team morale dropped 25%.": "İşçiler kahvenin kalitesi yüzünden grevde! Ekip morali %25 düştü.", "The workers are on strike over coffee quality! Production is halved for 30 seconds.": "İşçiler kahvenin kalitesi yüzünden grevde! Üretim 30 saniye yarıya düştü.", "Ferrox Steel": "Ferrox Çelik", "Voltana Motors": "Voltana Motor", "Valvio Valves": "Valvio Vana", "Yapıkent Construction": "Yapıkent İnşaat", "Steel prices surge after a mine strike": "Maden grevi sonrası çelik fiyatları fırladı", "Steel glut drives prices down": "Çelik bolluğu fiyatları düşürdü", "Construction boom: record building permits": "İnşaatta patlama: rekor yapı ruhsatı", "Interest rates rise, builders worried": "Faizler yükseldi, inşaatçılar tedirgin", "New efficiency rules favor modern motors": "Yeni verimlilik kuralları modern motorları öne çıkarıyor", "Copper shortage hits motor makers": "Bakır kıtlığı motor üreticilerini vurdu", "Valve maker recalls a faulty batch": "Vana üreticisi hatalı partiyi geri çağırdı", "Fire safety law tightened: sprinklers now mandatory": "Yangın yönetmeliği sıkılaştı: sprinkler artık zorunlu", "Rival pump maker faces a lawsuit": "Rakip pompa üreticisine dava açıldı", "Market jitters: investors nervous": "Piyasada tedirginlik: yatırımcılar gergin", "Data center wave boosts demand for cooling pumps": "Veri merkezi dalgası soğutma pompası talebini artırdı", "Calm day on the stock exchange": "Borsada sakin bir gün", "Pumpz Inc. (PMPZ)": "Pumpz A.Ş. (PMPZ)", "Not listed yet. Go public to sell 25% of the company for cash. Nothing resets. Shareholders then get part of your profits.": "Henüz borsada değil. Halka arz ile şirketin %25'ini satıp nakit al. Hiçbir şey sıfırlanmaz. Sonrasında hissedarlar kârın bir kısmını alır.", "Reach Regional Plant first": "Önce Bölge Fabrikası ol", "Your stake": "Payın", "Price of 1%": "%1'in fiyatı", "Market mood": "Piyasa havası", "Sell 5%": "%5 sat", "Buy back 5%": "%5 geri al", "You keep control above 51%. Buy back when the mood is low, sell when it is high.": "%51'in üstünde kontrol sende kalır. Hava kötüyken geri al, iyiyken sat.", "Finances": "Finans", "Stock market": "Borsa", "fictional companies": "hayali şirketler", "Buy 10%": "%10 al", "Buy 50%": "%50 al", "Sell all": "Hepsini sat", "No shares": "Hissen yok", "Sales": "Satış", "Upkeep": "Bakım-işletme", "Salaries": "Maaşlar", "Shareholder dividends": "Hissedar temettüsü", "Bank loan interest": "Kredi faizi", "Net": "Net", "Prices move every few seconds. Watch the news band.": "Fiyatlar birkaç saniyede bir değişir. Haber bandını takip et.", "New: Stock market! Trade shares and follow the news.": "Yeni: Borsa! Hisse al-sat, haberleri takip et.", "Buy back to 100% after IPO": "Halka arzdan sonra %100'e geri al", "We are a public company now. Every decision is watched. So I will make fewer decisions.": "Artık halka açık bir şirketiz. Her kararımız izleniyor. Ben de daha az karar vereceğim.", "That is... actually wise, Mr. Erol.": "Bu... aslında akıllıca, Erol Bey.", "Trader": "Borsacı", "Sell a stock with profit": "Bir hisseyi kârla sat", "Survivor": "Hayatta kalan", "Get out of a bank loan": "Banka kredisinden kurtul", "Upkeep (+8%)": "Bakım-işletme (+%8)", "Stocks": "Borsa", "Orders": "Siparişler", "Open the Foundry": "Dökümü aç", "Accept your first order": "İlk siparişini kabul et", "Deliver it on time": "Zamanında teslim et", "Buy an upgrade with the profit": "Kazançla bir yükseltme al", "Revenue": "Gelir", "Materials": "Malzeme", "Net profit": "Net kâr", "Deadline": "Termin", "Est. finish": "Tahmini bitiş", "Status": "Durum", "On time": "Yetişir", "Risky": "Riskli", "Progress": "İlerleme", "Smaller": "Küçült", "More time": "Süre uzat", "Accept": "Kabul et", "Decline": "Reddet", "Finish your current order first": "Önce mevcut siparişi bitir", "Referral": "Referans", "Paid by customer": "Müşteriden", "New offers are on the way.": "Yeni teklifler yolda.", "Tender": "İhale", "Grand hotel chain": "Büyük otel zinciri", "Seaside resort": "Sahil oteli", "City hotel": "Şehir oteli", "Ski resort hotel": "Kayak oteli", "Required set": "İstenen set", ": Electric main pump · Diesel backup pump · Jockey pump": ": Elektrikli ana pompa · Dizel yedek pompa · Jokey pompa", "Technical details": "Teknik detaylar", "Main pump: electric, 1,500 L/min at 8 bar": "Ana pompa: elektrikli, 8 bar'da 1.500 L/dk", "Backup pump: diesel, same duty, starts on power loss": "Yedek pompa: dizel, aynı kapasite, elektrik kesilince devreye girer", "Jockey pump: keeps the system at 8.5 bar": "Jokey pompa: sistemi 8,5 bar'da tutar", "Delivery test: flow and pressure on the test bench": "Teslim testi: test standında debi ve basınç", "Ready set, short deadline": "Hazır set, kısa termin", "Buy a stocked diesel unit. Fast, lower profit.": "Stoktaki dizel üniteyi satın al. Hızlı, düşük kâr.", "Wait for diesel supply": "Dizel tedarikini bekle", "Diesel engine arrives in 90 s. Slower, higher profit.": "Dizel motor 90 sn'de gelir. Daha yavaş, daha yüksek kâr.", "Choose this plan": "Bu planı seç", "Production": "Üretim", "Diesel engine": "Dizel motor", "In stock": "stokta", "Arrived": "geldi", "Test": "Test", "Run test": "Testi başlat", "Waiting": "bekliyor", "Testing…": "Test ediliyor…", "Selin speeds up the test": "Selin testi hızlandırıyor", "Hire Test Engineer Selin to halve the test time.": "Test süresini yarıya indirmek için Test Mühendisi Selin'i işe al.", "Delivered! Reference card earned": "Teslim edildi! Referans kartı kazanıldı", "Tender deadline missed": "İhale termini kaçtı", "The materials are lost. Mr. Erol: \"Next time we plan better. I mean, you plan better.\"": "Malzemeler boşa gitti. Erol Bey: \"Bir dahakine daha iyi planlarız. Yani, sen daha iyi planlarsın.\"", "Pump sale price ×1.5 · brings an extra order offer": "Pompa satış fiyatı ×1,5 · bir ek sipariş teklifi getirir", "Factory cooling line": "Fabrika soğutma hattı", "Building circulation": "Bina sirkülasyonu", "Office tower": "Ofis kulesi", "Drainage project": "Drenaj projesi", "Mine dewatering": "Maden susuzlaştırma", "Irrigation project": "Sulama projesi", "Water utility": "Su idaresi", "Smart campus": "Akıllı kampüs", "Local farm irrigation": "Yerel çiftlik sulaması", "The market is open. News will appear here.": "Piyasa açık. Haberler burada görünecek.", "Dealer stock order": "Bayi stok siparişi", "Distributor restock": "Distribütör stok yenileme", "Dealer": "Bayi", "Quantity is fixed by the project specification.": "Adet, proje şartnamesine göre sabittir.", "Standard pump sales pause while an order runs. Upgrades shorten the remaining time.": "Sipariş sürerken standart pompa satışı durur. Yükseltmeler kalan süreyi kısaltır.", "Assembled": "Montaj", "Capacity": "Kapasite", "Paid materials": "Ödenen malzeme", "To collect": "Tahsil edilecek", "Work rate": "İş hızı", "Electric main pump:": "Elektrikli ana pompa:", "Diesel backup pump:": "Dizel yedek pompa:", "Jockey pump:": "Jokey pompa:", "our production": "kendi üretimimiz", "external supply": "dış tedarik", "from stock": "stoktan", "Electric main + jockey": "Elektrikli ana + jokey", "Diesel backup": "Dizel yedek", "Acceptance test": "Kabul testi", "Ready": "hazır", "Grand hotel chain, 2nd hotel": "Büyük otel zinciri, 2. otel", "on order": "siparişte", "Orders were updated: your open order was cancelled and its materials refunded.": "Siparişler güncellendi: açık siparişin iptal edildi ve malzeme bedeli iade edildi.", "Orders updated": "Siparişler güncellendi", "Dark mode: on": "Koyu mod: açık", "Dark mode: off": "Koyu mod: kapalı", "Finish (no taps)": "Bitiş (dokunmadan)", "Taps saved": "Dokunuş kazancı", "Tap to build": "Dokunarak üret", "Needs taps": "Dokunuş gerek", "First job · materials free": "İlk işin · malzeme ücretsiz", "Delivered ✓": "Teslim edildi ✓", "Collected": "Tahsil edilen", "Late penalty": "Gecikme cezası", "Welcome back!": "Tekrar hoş geldin!", "Back to the factory": "Fabrikaya dön", "Daily bonus": "Günlük ikramiye", "Main pump and jockey assembled": "Ana pompa ve jokey monte edildi", "Diesel engine arrived": "Dizel motor geldi", "Selin is waiting to run the test.": "Selin testi bekliyor.", "The test bench is ready. Start the test.": "Test standı hazır. Testi başlat.", "Acceptance test finished.": "Kabul testi tamamlandı.", "(Hire Accountant Gülten to double offline sales.)": "(Muhasebeci Gülten'i işe alırsan çevrimdışı satış ikiye katlanır.)", "Target: 1,500 L/min @ 8 bar": "Hedef: 1.500 L/dk @ 8 bar", "Result: Passed ✓": "Sonuç: Geçti ✓", "Selin shortened the test from 20 s to 10 s.": "Selin testi 20 sn'den 10 sn'ye indirdi.", "The test took 20 s. Selin would halve it.": "Test 20 sn sürdü. Selin olsa yarıya inerdi.", "Mr. Erol: \"Our first big delivery! Cake for everyone. Begüm, is cake legal?\"": "Erol Bey: \"İlk büyük teslimatımız! Herkese pasta. Begüm, pasta yasal mı?\"", "I told the client our pumps never sleep. Then I took a nap.": "Müşteriye pompalarımız hiç uyumaz dedim. Sonra kestirdim.", "Our test bench has seen more pressure than me. Barely.": "Test standımız benden fazla basınç gördü. Az farkla.", "Efficiency is my middle name. My first name is Erol.": "Verimlilik benim göbek adım. İlk adım Erol.", "I asked Metin for faster Wi-Fi. He gave me a longer cable.": "Metin'den daha hızlı internet istedim. Daha uzun kablo verdi.", "Begüm says I cannot call every meeting urgent. Urgently noted.": "Begüm her toplantıya acil diyemezmişim. Acilen not aldım.", "Selin tested my coffee. Flow: low. Pressure: high.": "Selin kahvemi test etti. Debi düşük, basınç yüksek.", "Rıza fixed the machine with one tap. I have been tapping all day. Nothing.": "Rıza makineyi tek vuruşla tamir etti. Ben bütün gün dokunuyorum. Hiçbir şey.", "Jockey pump? I thought it was a pump that rides horses.": "Jokey pompa mı? Ben at binen bir pompa sanıyordum.", "Another delivery! Someone ring a bell. Not the stock exchange one, Begüm said no.": "Bir teslimat daha! Biri zil çalsın. Borsa gongu değil, Begüm izin vermedi.", "The truck is gone and so is my worry.": "Kamyon gitti, endişem de gitti.", "Customers love us. Mostly because of me.": "Müşteriler bizi seviyor. Çoğunlukla benim sayemde.", "Delivered on time. I'd like to thank myself.": "Zamanında teslim. Kendime teşekkür etmek istiyorum.", "While you were away I supervised the assembly. Well, I slept, but the assembly finished.": "Sen yokken montajı ben denetledim. Yani uyudum ama montaj bitti.", "I kept your seat warm. And your coffee. I drank the coffee.": "Yerini sıcak tuttum. Kahveni de. Kahveyi ben içtim.", "Nothing happened while you were away. Except everything. Look!": "Sen yokken hiçbir şey olmadı. Her şey dışında. Bak!", "Welcome back! I told everyone you were in a very important meeting.": "Hoş geldin! Herkese çok önemli bir toplantıda olduğunu söyledim."};
const TRX=[
[/^\+(.+) work$/,m=>'+'+m[1]+' iş'],
[/^Finish: (.+) → (.+)$/,m=>'Bitiş: '+m[1].replace(/ s$/,' sn')+' → '+m[2].replace(/ s$/,' sn')],
[/^Away for (?:(\d+) h )?(\d+) min$/,m=>'Yokluğun: '+(m[1]?m[1]+' saat ':'')+m[2]+' dk'],
[/^(.+): assembly finished$/,m=>tt(m[1])+': montaj bitti'],
[/^(.+): assembly (\d+)%$/,m=>tt(m[1])+': montaj %'+m[2]],
[/^Diesel engine arrives in (\d+) s$/,m=>'Dizel motor '+m[1]+' sn içinde gelecek'],
[/^Sales while away: \+(.+)$/,m=>'Yokluğunda satış: +'+m[1]],
[/^Daily bonus \(day (\d+)\): \+(.+)$/,m=>'Günlük ikramiye ('+m[1]+'. gün): +'+m[2]],
[/^Balance: (.+) → (.+)$/,m=>'Bakiye: '+m[1]+' → '+m[2]],
[/^Mr\. Erol: "(.+)"$/,m=>'Erol Bey: "'+tt(m[1])+'"'],
[/^Measured: (.+) L\/min @ ([\d.]+) bar$/,m=>'Ölçülen: '+m[1]+' L/dk @ '+m[2].replace('.',',')+' bar'],
[/^Collected: (.+)$/,m=>'Tahsil edilen: '+m[1]],
[/^Materials: (.+)$/,m=>'Malzeme: '+m[1]],
[/^Late penalty: (.+)$/,m=>'Gecikme cezası: '+m[1]],
[/^Net profit: (.+)$/,m=>'Net kâr: '+m[1]],
[/^Reference card earned: (.+)$/,m=>'Referans kartı kazanıldı: '+tt(m[1])],
[/^(Cavitation|A seal is leaking|The motor overheated|A bearing is screaming) at (.+)! It runs at half speed until repaired\. Repair now for (.+), or wait 60 s\.$/,m=>({'Cavitation':'Kavitasyon','A seal is leaking':'Salmastra kaçırıyor','The motor overheated':'Motor aşırı ısındı','A bearing is screaming':'Rulman çığlık atıyor'}[m[1]])+': '+tt(m[2])+'! Tamir edilene kadar yarı hızda çalışıyor. Şimdi '+m[3]+' ile tamir et ya da 60 sn bekle.'],
[/^Industrial spies stole our pump designs! We lost (.+)\. A good lawyer could have won it back\.$/,m=>'Endüstriyel casuslar pompa tasarımlarımızı çaldı! '+m[1]+' kaybettik. İyi bir avukat bunu geri alabilirdi.'],
[/^(.+) work\/s · on order$/,m=>m[1]+' iş/sn · siparişte'],
[/^(.+) work\/s · (.+)\/s$/,m=>m[1]+' iş/sn · '+m[2]+'/sn'],
[/^(.+) work\/s · ×2 at level (\d+)$/,m=>m[1]+' iş/sn · '+m[2]+'. seviyede ×2'],
[/^(.+) work\/s$/,m=>m[1]+' iş/sn'],
[/^(.+) × (.+) · (.+) work\/unit$/,m=>m[1]+' × '+tt(m[2])+' · '+m[3]+' iş/adet'],
[/^1 set · (.+) work$/,m=>'1 set · '+m[1]+' iş'],
[/^Late (\d+) s · −(\d+)%$/,m=>m[1]+' sn gecikme · −%'+m[2]],
[/^(.+?)(?: order)? delivered (\d+) s late\. Late penalty: −(\d+)%\. We collected (.+)\.$/,m=>sip(m[1])+' '+m[2]+' sn geç teslim edildi. Gecikme cezası: −%'+m[3]+'. Tahsil edilen: '+m[4]+'.'],
[/^([\d.]+) bar · (.+) L\/min$/,m=>m[1].replace('.',',')+' bar · '+m[2]+' L/dk'],
[/^Arrives in (\d+) s$/,m=>m[1]+' sn içinde gelecek'],
[/^Diesel engine arrives in (\d+) s\. Slower, higher profit\.$/,m=>'Dizel motor '+m[1]+' sn içinde gelir. Daha yavaş, daha yüksek kâr.'],
[/^Getting started (\d+)\/(\d+)$/,m=>'Başlangıç '+m[1]+'/'+m[2]],
[/^Getting started complete! \+(.+)$/,m=>'Başlangıç tamam! +'+m[1]],
[/^([\d.,]+(?: ?[A-Za-z]+)?) × (.+)$/,m=>m[1]+' × '+tt(m[2])],
[/^Need (.+) for materials$/,m=>'Malzeme için '+m[1]+' gerekli'],
[/^Requires: (.+)$/,m=>'Gerekli: '+tt(m[1])],
[/^Reference cards: (\d+)$/,m=>'Referans kartı: '+m[1]],
[/^New tender: (.+)$/,m=>'Yeni ihale: '+tt(m[1])],
[/^(.+) \(referral\)$/,m=>tt(m[1])+' (referans)'],
[/^Arrives in (\d+) s$/,m=>m[1]+' sn içinde gelir'],
[/^Testing… ([\d.]+) bar · (.+) L\/min$/,m=>'Test ediliyor… '+m[1].replace('.',',')+' bar · '+m[2]+' L/dk'],
[/^~(\d+) s$/,m=>'~'+m[1]+' sn'],
[/^Accept (\d+) orders$/,m=>m[1]+' sipariş kabul et'],
[/^Deliver (\d+) orders? on time$/,m=>m[1]+' siparişi zamanında teslim et'],
[/^The (.+) fire pump set passed the test and is running\. New hotel offers will come your way\. Mr\. Erol: "Our first big delivery! Cake for everyone\. Begüm, is cake legal\?"$/,m=>tt(m[1])+' yangın pompa seti testten geçti ve çalışıyor. Yeni otel teklifleri gelecek. Erol Bey: "İlk büyük teslimatımız! Herkese pasta. Begüm, pasta yasal mı?"'],
[/^Mr\. Erol: "I love employees who show up every day!" You earned (.+)\. Balance: (.+) → (.+)\. Come back tomorrow: the reward grows for up to 7 days\.$/,m=>'Erol Bey: "Her gün işe gelen çalışanı severim!" '+m[1]+' kazandın. Bakiye: '+m[2]+' → '+m[3]+'. Yarın da gel: ödül 7 güne kadar büyür.'],
[/^Industrial spies stole our pump designs! We lost (.+)\. Loveyar Begüm is already in court\.$/,m=>'Endüstriyel casuslar pompa tasarımlarımızı çaldı! '+m[1]+' kaybettik. Loveyar Begüm şimdiden mahkemede.'],
[/^Industrial spies stole our pump designs! We lost (.+)\. A good lawyer could have won some of it back\.$/,m=>'Endüstriyel casuslar pompa tasarımlarımızı çaldı! '+m[1]+' kaybettik. İyi bir avukat bir kısmını geri alabilirdi.'],
[/^Loveyar Begüm won the case: \+(.+)$/,m=>'Loveyar Begüm davayı kazandı: +'+m[1]],
[/^(Cavitation|A seal is leaking|The motor overheated|A bearing is screaming) at (.+)! It stops until repaired\. Repair now for (.+), or wait 60 s\.$/,m=>({'Cavitation':'Kavitasyon','A seal is leaking':'Salmastra kaçırıyor','The motor overheated':'Motor aşırı ısındı','A bearing is screaming':'Rulman çığlık atıyor'}[m[1]])+': '+tt(m[2])+'! Tamir edilene kadar duruyor. Şimdi '+m[3]+' ile tamir et ya da 60 sn bekle.'],
[/^Customs held our shipment and charged a storage fee of (.+)\.$/,m=>'Gümrük sevkiyatımızı bekletti ve '+m[1]+' ardiye ücreti kesti.'],
[/^(.+) · Our costs ([+−])(\d+)% for 90 s$/,m=>tt(m[1])+' · Maliyetlerimiz '+m[2]+'%'+m[3]+' (90 sn)'],
[/^Upkeep \(([+−])(\d+)%\)$/,m=>'Bakım-işletme ('+m[1]+'%'+m[2]+')'],
[/^Go public \(\+(.+)\)$/,m=>'Halka arz et (+'+m[1]+')'],
[/^You sold 25% of the company for (.+)\. Shareholders now receive part of the profits\. Mr\. Erol: "I rang the bell\. Twice\."$/,m=>"Şirketin %25'ini "+m[1]+" karşılığında sattın. Hissedarlar artık kârdan pay alıyor. Erol Bey: \"Gongu çaldım. İki kere.\""],
[/^Sold 5% for \+(.+)$/,m=>'%5 satıldı: +'+m[1]],
[/^Bought back 5% for (.+)$/,m=>'%5 geri alındı: '+m[1]],
[/^Sold with profit: \+(.+)$/,m=>'Kârla satıldı: +'+m[1]],
[/^Sold at a loss: (.+)$/,m=>'Zararına satıldı: '+m[1]],
[/^Holding (.+)$/,m=>'Elinde '+m[1]],
[/^([▲▼]) (\d+)%$/,m=>m[1]+' %'+m[2]],
[/^Next: (.+)$/,m=>'Sonraki: '+tt(m[1])],
[/^(.+) pumps\/s · ×2 at level (\d+)$/,m=>m[1]+' pompa/sn · '+m[2]+'. seviyede ×2'],
[/^(.+) pumps\/s · (.+)\/s$/,m=>m[1]+' pompa/sn · '+m[2]+'/sn'],
[/^(.+) pumps\/s$/,m=>m[1]+' pompa/sn'],
[/^Production ×(\S+) · (\d+) s$/,m=>'Üretim ×'+m[1]+' · '+m[2]+' sn'],
[/^(.+): (.+) fire pumps$/,m=>tt(m[1])+' için '+m[2]+' yangın pompası'],
[/^(.+) \/ (.+) pumps$/,m=>m[1]+' / '+m[2]+' pompa'],
[/^(\d+) s$/,m=>m[1]+' sn'],
[/^Ready in (\d+) s$/,m=>m[1]+' sn sonra'],
[/^(.+) · \+full$/,m=>tt(m[1])+' · tam moral'],
[/^(.+) · \+(\d+)%$/,m=>tt(m[1])+' · +%'+m[2]],
[/^(\d+)% · (.+)$/,m=>'%'+m[1]+' · '+m[2]],
[/^\+(\d+)% production$/,m=>'+%'+m[1]+' üretim'],
[/^Tap (\d+) times$/,m=>m[1]+' kez dokun'],
[/^Complete (\d+) orders?$/,m=>m[1]+' sipariş yetiştir'],
[/^Buy (\d+) department levels$/,m=>m[1]+' departman seviyesi al'],
[/^Boost team morale (\d+) times$/,m=>'Ekip moralini '+m[1]+' kez yükselt'],
[/^Earn (₺.+) more$/,m=>m[1]+' daha kazan'],
[/^Earn (₺.+)$/,m=>m[1]+' kazan'],
[/^(\d+) ready!$/,m=>m[1]+' hazır!'],
[/^Badge earned: (.+) · production \+5%$/,m=>'Rozet kazandın: '+tt(m[1])+' · üretim +%5'],
[/^Task complete! \+(.+)$/,m=>'Görev tamam! +'+m[1]],
[/^New outfit for Mr\. Erol: (.+) \(Style tab\)$/,m=>"Erol Bey'e yeni kıyafet: "+tt(m[1])+' (Stil sekmesi)'],
[/^(.+) sped up! Production doubled\. All part of my plan, of course\.$/,m=>tt(m[1])+' hızlandı! Üretim iki katına çıktı. Tabii hepsi benim planımdı.'],
[/^(.+) joined the team! Welcome party\? No\? Okay\.$/,m=>m[1]+' ekibe katıldı! Hoş geldin partisi? Yok mu? Peki.'],
[/^(.+) is now in production! Everyone at the trade fair will talk about it\. My idea, obviously\.$/,m=>tt(m[1])+' artık üretimde! Fuarda herkes bundan bahsedecek. Fikir benimdi tabii.'],
[/^(.+) added to the yard! Very classy\. Like me\.$/,m=>tt(m[1])+' bahçeye eklendi! Çok şık. Tıpkı benim gibi.'],
[/^(.+?)(?: order)? delivered on time! Reward: (.+)\. I arranged that\.$/,m=>sip(m[1])+' zamanında teslim! Ödül: '+m[2]+'. Bunu ben ayarladım.'],
[/^We missed the (.+) order\.\.\. Next time! I'm still proud of us\.$/,m=>sip(m[1])+'ni yetiştiremedik... Bir dahakine! Yine de gurur duyuyorum.'],
[/^(New: .+) Mr\. Erol: "My idea, of course\."$/,m=>tt(m[1])+' Erol Bey: "Benim fikrimdi tabii."'],
[/^Daily reward: day (\d+)$/,m=>'Günlük ödül: '+m[1]+'. gün'],
[/^Mr\. Erol: "I love employees who show up every day!" You earned (.+)\. Come back tomorrow: the reward grows for up to 7 days\.$/,m=>'Erol Bey: "Her gün işe gelen çalışanı severim!" '+m[1]+' kazandın. Yarın da gel: ödül 7 güne kadar büyür.'],
[/^You earned (.+) while away!$/,m=>'Sen yokken '+m[1]+' kazandın!'],
[/^Mr\. Erol: "I ran the factory for (?:(\d+) h )?(\d+) min\. Well\.\.\. mostly by napping\."( \(Hire Accountant Gülten to double offline earnings\.\))?$/,m=>'Erol Bey: "Fabrikayı '+(m[1]?m[1]+' saat ':'')+m[2]+' dakika boyunca ben yönettim. Şey... çoğunu uyuyarak."'+(m[3]?" (Muhasebeci Gülten'i işe alırsan çevrimdışı kazanç ikiye katlanır.)":'')],
[/^You are now a (.+)!$/,m=>'Artık '+tt(m[1])+' oldun!'],
[/^(\d+) deals at the fair!$/,m=>'Fuarda '+m[1]+' anlaşma!'],
[/^You earned (.+?)\. Mr\. Erol: "(.+)"$/,m=>m[1]+' kazandın. Erol Bey: "'+tt(m[2])+'"'],
[/^You now have (\d+) investors: \+(\d+)% production on every run\. Mr\. Erol: "Back to the workshop! I missed the smell of cast iron\."$/,m=>'Artık '+m[1]+' yatırımcın var: her turda +%'+m[2]+' üretim. Erol Bey: "Atölyeye dönüyoruz! Dökme demir kokusunu özlemiştim."'],
[/^Go public \(\+(\d+) investors\)$/,m=>'Halka arz et (+'+m[1]+' yatırımcı)'],
[/^IPOs done: (\d+)\. Later runs grow much faster\.$/,m=>'Yapılan halka arz: '+m[1]+'. Sonraki turlar çok daha hızlı büyür.'],
[/^Each badge adds a permanent \+5% to all production\. Earned: (\d+) \/ (\d+)$/,m=>'Her rozet tüm üretime kalıcı +%5 ekler. Kazanılan: '+m[1]+' / '+m[2]],
[/^Deals: (\d+)$/,m=>'Anlaşma: '+m[1]],
[/^(\d+)%$/,m=>'%'+m[1]],
[/^(.+)\/s$/,m=>m[1]+'/sn'],
[/^([\d.,]+)%\/min$/,m=>'dakikada %'+m[1].replace('.',',')],
[/^Chapter (\d+)$/,m=>'Bölüm '+m[1]],
[/^(\d+)\. (.+)$/,m=>m[1]+'. '+tt(m[2])]
];
function tt(x){if(LANG!=='tr'||!x)return x;const k=x.trim();if(!k||!/[A-Za-z]/.test(k))return x;if(TRD[k]!==undefined)return x.replace(k,TRD[k]);
  for(const [re,f] of TRX){const m=k.match(re);if(m)return x.replace(k,f(m));}return x;}
const sip=n=>{const t=tt(n);return /sipariş|yenileme/i.test(t)?t:t+' siparişi';};
function trNode(n){if(n.nodeType===3){const p=n.parentNode;if(!p||p.nodeName==='SCRIPT'||p.nodeName==='STYLE'||p.nodeName==='text')return;const v=tt(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;}
  else if(n.nodeType===1&&n.nodeName!=='svg'&&n.nodeName!=='SCRIPT'&&n.nodeName!=='STYLE'){for(const c of [...n.childNodes])trNode(c);}}
if(LANG==='tr'){document.documentElement.lang='tr';trNode(document.body);
  new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')trNode(m.target);else m.addedNodes.forEach(trNode);}}).observe(document.body,{subtree:true,childList:true,characterData:true});}

const DEPTS=[
 {n:'Foundry',d:'Casting casings and impellers',c:150,r:.2,col:'#e0342b'},
 {n:'Machining',d:'Lathes and milling machines',c:1500,r:1.5,col:'#f08a24'},
 {n:'Assembly Line',d:'Motor meets pump',c:18000,r:10,col:'#d4a017'},
 {n:'Test Bench',d:'Pressure and flow testing',c:250000,r:60,col:'#2f9e5b'},
 {n:'Shipping',d:'The truck fleet hits the road',c:4e6,r:350,col:'#2b6cb0'},
 {n:'Global Dealer Network',d:'Sales on five continents',c:7e7,r:2000,col:'#7b3fa0'}];
const EMPS=[
 {n:'Foreman Rıza',d:'Tap power ×5',c:3000,k:'tap',v:5,f:{s:'#e3a77d',h:'#3b2a20',t:'cap',m:1}},
 {n:'Test Engineer Selin',d:'All production ×1.5',c:50000,k:'prod',v:1.5,f:{s:'#f1c6a4',h:'#7a3b1e',t:'long',g:1}},
 {n:'Sales Rep Burak',d:'Pump sale price ×1.5 · brings an extra order offer',c:400000,k:'price',v:1.5,f:{s:'#c98d63',h:'#1d1d1d',t:'short'}},
 {n:'Accountant Gülten',d:'Offline earnings 50% → 100%',c:3e6,k:'off',v:1,f:{s:'#f3c9a8',h:'#9a9a9a',t:'bun',g:1}},
 {n:'R&D Engineer Kaan',d:'All production ×2',c:5e7,k:'prod',v:2,f:{s:'#dcae88',h:'#5b3a1f',t:'short',g:1}},
 {n:'Export Manager Deniz',d:'Sale price ×2',c:2e9,k:'price',v:2,f:{s:'#b97d55',h:'#2a1a10',t:'long'}},
 {n:'IT Metin',d:'Keeps the servers up: offline earnings last 24 hours instead of 8',c:6e5,k:'offcap',v:1,f:{s:'#e0b089',h:'#2a1a10',t:'short',g:1,hs:1}},
 {n:'Loveyar Begüm',d:'Company lawyer. Airtight contracts: order rewards ×2',c:2e7,k:'order',v:2,f:{s:'#f1c6a4',h:'#3b2416',t:'long',law:1}}];
const G='#2f9e5b',D='#1f6e40',L='#7fd6a1';
const P_IN=`<rect x="10" y="-6" width="70" height="6" rx="2" fill="#3d4a44"/><rect x="4" y="-26" width="16" height="12" fill="${G}"/><rect x="0" y="-30" width="5" height="20" rx="1.5" fill="${D}"/><rect x="70" y="-26" width="16" height="12" fill="${G}"/><rect x="85" y="-30" width="5" height="20" rx="1.5" fill="${D}"/><ellipse cx="45" cy="-20" rx="26" ry="14" fill="${G}" stroke="${D}" stroke-width="2.5"/><rect x="38" y="-44" width="14" height="12" fill="#9aa3a0"/><rect x="28" y="-80" width="34" height="38" rx="6" fill="${G}"/><g stroke="${D}" stroke-width="2">${[-72,-65,-58,-51].map(y=>`<line x1="31" y1="${y}" x2="59" y2="${y}"/>`).join('')}</g><ellipse cx="45" cy="-80" rx="17" ry="4" fill="${D}"/>`;
const P_DZ=`<rect x="-4" y="-6" width="98" height="6" rx="2" fill="#3d4a44"/><rect x="0" y="-42" width="18" height="36" rx="2" fill="${D}"/><g stroke="${L}" stroke-width="1.5" opacity=".7">${[-38,-33,-28,-23,-18,-13].map(y=>`<line x1="3" y1="${y}" x2="15" y2="${y}"/>`).join('')}</g><rect x="18" y="-36" width="36" height="30" rx="4" fill="${G}"/><rect x="22" y="-45" width="28" height="9" rx="2" fill="${D}"/><rect x="42" y="-60" width="5" height="16" fill="#555"/><rect x="23" y="-30" width="11" height="11" rx="2" fill="#4a4f55"/><rect x="54" y="-25" width="7" height="10" fill="#9aa3a0"/><rect x="68" y="-46" width="12" height="12" fill="${G}"/><rect x="65" y="-49" width="18" height="4" fill="${D}"/><circle cx="74" cy="-22" r="14" fill="${G}" stroke="${D}" stroke-width="2.5"/><circle cx="74" cy="-22" r="5" fill="${D}"/>`;
const P_EL=`<rect x="-6" y="-6" width="102" height="6" rx="2" fill="#3d4a44"/><rect x="-2" y="-58" width="20" height="52" rx="3" fill="#4a4f55"/><rect x="1" y="-54" width="14" height="10" rx="1.5" fill="#1d2b25"/><circle cx="5" cy="-38" r="2.5" fill="${L}"/><circle cx="12" cy="-38" r="2.5" fill="#ffc23d"/><rect x="2" y="-30" width="12" height="2" fill="#7b2e22"/><rect x="2" y="-25" width="12" height="2" fill="#7b2e22"/>
<rect x="22" y="-38" width="34" height="30" rx="6" fill="${G}"/><g stroke="${D}" stroke-width="2">${[28,34,40,46,52].map(x=>`<line x1="${x}" y1="-35" x2="${x}" y2="-11"/>`).join('')}</g><ellipse cx="23" cy="-23" rx="4" ry="14" fill="${D}"/><rect x="28" y="-46" width="14" height="8" rx="2" fill="${D}"/>
<path d="M56 -30 h10 v14 h-10z" fill="#ffc23d" stroke="#c98a10" stroke-width="1.5"/><rect x="66" y="-36" width="26" height="26" rx="9" fill="${G}" stroke="${D}" stroke-width="2.5"/><rect x="64" y="-24" width="30" height="4" fill="${D}"/><rect x="73" y="-48" width="12" height="12" fill="${G}"/><rect x="70" y="-51" width="18" height="4" fill="${D}"/><rect x="72" y="-10" width="14" height="4" fill="${D}"/>`;
const RF=x=>x.split('#2f9e5b').join('#d7263d').split('#1f6e40').join('#8e1626').split('#7fd6a1').join('#ff9aa5');
const P_SB=`<rect x="28" y="-5" width="34" height="5" rx="2" fill="#3d4a44"/><rect x="34" y="-72" width="22" height="67" rx="10" fill="${G}"/><rect x="34" y="-44" width="22" height="10" fill="${D}"/><g stroke="${L}" stroke-width="1.5">${[38,42,46,50].map(x=>`<line x1="${x}" y1="-43" x2="${x}" y2="-35"/>`).join('')}</g><rect x="38" y="-68" width="5" height="22" rx="2" fill="${L}" opacity=".5"/><rect x="40" y="-84" width="10" height="13" fill="${D}"/><path d="M45 -84 q22 -12 34 8" stroke="#222" stroke-width="2.5" fill="none"/>`;
const P_VT=`<rect x="6" y="-6" width="78" height="6" rx="2" fill="#3d4a44"/><path d="M20 -6 L70 -6 L61 -42 L29 -42Z" fill="${G}"/><rect x="62" y="-32" width="20" height="13" fill="${G}"/><rect x="80" y="-36" width="6" height="21" rx="1.5" fill="${D}"/><rect x="36" y="-50" width="18" height="8" fill="#9aa3a0"/><rect x="27" y="-90" width="36" height="40" rx="6" fill="${G}"/><g stroke="${D}" stroke-width="2">${[29,35,41,47,53,59].map(x=>`<line x1="${x+2}" y1="-86" x2="${x+2}" y2="-54"/>`).join('')}</g><ellipse cx="45" cy="-90" rx="18" ry="4" fill="${D}"/>`;
const P_IOT=()=>PUMP+`<rect x="14" y="-66" width="26" height="18" rx="3" fill="#1d2b25"/><path d="M18 -54 l6 -5 l5 3 l6 -6" stroke="${L}" stroke-width="2" fill="none"/><line x1="27" y1="-48" x2="27" y2="-36" stroke="#555" stroke-width="2"/><g fill="none" stroke="${G}" stroke-width="2.5" stroke-linecap="round"><path d="M74 -70 q10 -9 20 0"/><path d="M78 -65 q6 -5 12 0"/></g><circle cx="84" cy="-61" r="2.5" fill="${G}"/>`;
const PRODUCTS=[
 {n:'Horizontal Centrifugal Pump',d:'Your first product. It all started here.',c:0,m:1,g:()=>PUMP},
 {n:'Vertical Inline Pump',d:'Sale price ×1.5',c:30000,m:1.5,g:()=>P_IN},
 {n:'Electric Fire Pump Set',d:'Sale price ×1.5',c:1e6,m:1.5,g:()=>RF(P_EL)},
 {n:'Diesel Fire Pump Set',d:'Sale price ×2',c:3e7,m:2,g:()=>RF(P_DZ)},
 {n:'Submersible Pump',d:'Sale price ×2',c:8e8,m:2,g:()=>P_SB},
 {n:'Vertical Turbine Pump',d:'Sale price ×2',c:2e10,m:2,g:()=>P_VT},
 {n:'Smart IoT Pump',d:'Sale price ×2.5',c:5e11,m:2.5,g:P_IOT}];
const ACH=[
 ['First pump','Build your first pump',()=>S.pumps>=1],['Mass production','Build 1,000 pumps',()=>S.pumps>=1e3],['Pump waterfall','Build 100K pumps',()=>S.pumps>=1e5],['Pump ocean','Build 10M pumps',()=>S.pumps>=1e7],
 ['Tap master','Tap 500 times',()=>S.taps>=500],['First delivery','Complete 1 order',()=>S.done>=1],['Order monster','Complete 10 orders',()=>S.done>=10],
 ['Erol\'s buddy','Tap Mr. Erol 20 times',()=>S.nt>=20],['Millionaire','Earn ₺1M in total',()=>S.life>=1e6],['Full team','Hire all staff',()=>S.emp.every(x=>x)],
 ['Full catalog','Unlock every product',()=>S.prod.every(x=>x)],['Loyal employee','Open 7 daily gifts',()=>S.dy.s>=7],['Global giant','Reach the final stage',()=>stageIdx()>=4],['Gone public','Complete your first IPO',()=>S.ipo>=1],['Fair star','Close 25 deals in one fair',()=>S.bestFair>=25],['Task master','Complete 10 daily tasks',()=>S.tdone>=10],['Happy team','Reach 100% morale',()=>S.mor>=100],['Trader','Sell a stock with profit',()=>(S.trades||0)>=1],['Survivor','Get out of a bank loan',()=>S.surv>=1],['Envelope opener','Win an open tender',()=>(S.tWon||0)>=1],['Merger','Take over a rival pump company',()=>(S.acqB||[]).length>=1],['Consolidator','Take over 5 rival pump companies',()=>(S.acqB||[]).length>=5],['Fire safety hero','Deliver a fire tender during Fire Safety Week',()=>!!S.fswD],['World record','Build the world\'s largest fire pump station',()=>(S.mega||0)>=5]];
const STAGES=[[0,'Workshop'],[1e5,'Factory'],[1e8,'Regional Plant'],[1e11,'National Leader'],[1e13,'Global Giant']];
const QUOTES=["I'm not a boss, I'm a visionary.","Pumps push water, Erol pushes profits!","This meeting could have been an email. But it wasn't.","There's no 'I' in team. There's no 'I' in 'Erol' either. Coincidence? I think not.","I feel so productive today. Let's take a coffee break.","Like my tie? A gift for the world's best boss. From me.","Pressure? I shine under pressure. Just ask our pumps!","I told the client our pumps never sleep. Then I took a nap.","Our test bench has seen more pressure than me. Barely.","Efficiency is my middle name. My first name is Erol.","I asked Metin for faster Wi-Fi. He gave me a longer cable.","Begüm says I cannot call every meeting urgent. Urgently noted.","Selin tested my coffee. Flow: low. Pressure: high.","Rıza fixed the machine with one tap. I have been tapping all day. Nothing.","Jockey pump? I thought it was a pump that rides horses."];
const STAFF_EV=[
 [6,'IT Metin: "Have you tried turning the factory off and on again?" It worked! Production ×2 for 30 seconds.','Thanks, Metin',()=>{boost(2,30)}],
 [6,'IT Metin fixed the sales website. Orders are pouring in!','Nice',()=>{const g=Math.max(300,income()*60);gain(g);return '+'+fmtM(g)}],
 [7,'Loveyar Begüm, our lawyer, found a late-payment clause. The client pays a penalty to us!','Collect',()=>{const g=Math.max(500,income()*90);gain(g);return '+'+fmtM(g)}],
 [7,'Loveyar Begüm: "Mr. Erol, you cannot sign contracts with a crayon." Fair point.','Noted',()=>{const g=Math.max(200,income()*30);gain(g);return '+'+fmtM(g)}]];
const EVENTS=[
 {t:'I played golf with a client and landed a big deal!',b:'Collect',f:()=>{const g=Math.max(200,income()*60);gain(g);return '+'+fmtM(g)}},
 {t:'I held a motivation meeting! Everyone works twice as fast for 30 seconds.',b:'Awesome!',f:()=>{boost(2,30)}},
 {t:'I bought cake for everyone! You pay the bill, but production is ×3 for 20 seconds.',b:'Okay...',run:()=>{const bill=Math.max(0,S.money*.05);sayC(LL('I bought cake for everyone! The bill is '+fmtM(bill)+'. If you pay, production is ×3 for 20 seconds.','Herkese pasta aldım! Hesap '+fmtM(bill)+'. Ödersen 20 saniye boyunca üretim ×3.'),[[LL('Pay, let\'s celebrate','Öde, kutlayalım'),()=>{S.money-=bill;boost(3,20);return '×3';}],[LL('Pass','Pas'),null,true]]);}},
 {t:'I bought myself a "World\'s Best Boss" trophy. Celebration bonus!',b:'Congrats(!)',f:()=>{const g=Math.max(100,income()*25);gain(g);return '+'+fmtM(g)}},
 {t:'I accidentally added an extra zero to the price list. Nobody noticed!',b:'Shhh...',f:()=>{const g=Math.max(300,income()*90);gain(g);return '+'+fmtM(g)}}];

const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const fresh=()=>({money:0,life:0,pumps:0,lv:DEPTS.map(()=>0),emp:EMPS.map(()=>false),last:Date.now(),order:null,nextOrder:40,nextEvent:25,bx:1,bt:0,prod:PRODUCTS.map((_,i)=>i===0),ach:[],taps:0,nt:0,done:0,dy:{d:'',s:0},v:2,inv:0,ipo:0,snd:true,mus:false,nextFair:150,un:[],offers:[],acc:0,refs:0,tenderShown:0,nextTender:0,boardT:0,guideDone:0,ug:0,own:1,sent:1,hold:{},basis:{},px:{},hist:{},costMul:1,cmT:0,brk:null,surv:0,wasDebt:0,trades:0,story:[],out:{hat:'none',glasses:'none',suit:'navy'},deco:[],oseen:[],mor:80,mc:[0,0,0],q:{d:'',l:[],all:false},earned:0,lb:0,fairs:0,mu:0,tdone:0});
let S=fresh();
try{const L=JSON.parse(store.get('pompaFab'));if(L&&L.own==null)L.own=1;if(L&&L.order&&!L.order.kind)L.order=null;if(L&&L.order&&L.order.kind==='std'&&!L.order.uw){L.money=(L.money||0)+(L.order.cost||0);L.order=null;L.refundNote=1;}if(L&&Array.isArray(L.offers))L.offers=L.offers.filter(o=>o.kind==='hotel'||o.uw);if(L&&L.offers==null&&(L.life||0)>5000)L.guideDone=1;if(L&&Array.isArray(L.lv)){S=Object.assign(fresh(),L);S.v=2;S.lv=DEPTS.map((_,i)=>L.lv[i]||0);S.emp=EMPS.map((_,i)=>!!(L.emp||[])[i]);const op=L.prod||[];const mp=L.v>=2?op:[op[0],op[1],!!op[2],op[2],op[3],op[4],op[5]];S.prod=PRODUCTS.map((_,i)=>i===0||!!mp[i]);S.ach=Array.isArray(L.ach)?L.ach:[];S.dy=L.dy&&typeof L.dy==='object'?L.dy:{d:'',s:0};}}catch(e){}

function fmt(n){if(n<1000)return (n<10&&n%1?n.toFixed(1):Math.floor(n)).toString().replace('.',LANG==='tr'?',':'.');
  const u=LANG==='tr'?[' bin',' Mn',' Mr',' Tn',' Kt',' Kn']:['K','M','B','T','Qa','Qi'];let i=-1;while(n>=1000&&i<u.length-1){n/=1000;i++}
  return n.toLocaleString(LANG==='tr'?'tr-TR':'en-US',{maximumFractionDigits:n<100?2:1})+u[i];}
const fmtM=n=>(n<0?'−':'')+'₺'+fmt(Math.abs(n));
const effMul=k=>EMPS.reduce((m,e,i)=>S.emp[i]&&e.k===k?m*empV(i):m,1);const lawOn=()=>!!(S.emp[7]&&S.lawT>0),ordMul=()=>effMul('order')/(lawOn()?2:1);
const tapPow=()=>effMul('tap')*(rdH('u',3)?2:1);
const prodMul=()=>PRODUCTS.reduce((m,p,i)=>S.prod[i]?m*p.m:m,1);
const price=()=>10*effMul('price')*prodMul()*((S.campT||0)>0?2:1)*(1+dlB());
const achMul=()=>(1+.05*S.ach.length)*(1+.1*S.inv)*(1+.03*(S.deco||[]).length)*(1+.05*((S.map||[]).length+(S.mapTot||0)))*(1+.1*(S.acqC||[]).length)*rdProd()*balMul()*(chOn('slow')?.5:1)*(chDone('slow')?1.15:1)*3**(S.cn||0)*2**(S.leg||0);
const divMul=()=>1-(1-(S.own??1))*.5;
const upkeep=()=>.25*baseRate()*price()*(S.costMul||1)*(1-.05*cLv('sun'));
const salaries=()=>hrSal()*Math.min(EMPS.reduce((a,e,i)=>S.emp[i]?a+e.c/4000:a,0),.2*baseRate()*price());
const dividends=()=>income()*(1-divMul());
const expenses=()=>upkeep()+salaries();
const netInc=()=>income()*divMul()-expenses();
const valuation=()=>Math.max(1000,(baseRate()*price()*divMul()-expenses())*3600)*(S.sent||1);
const offRate=()=>S.emp[3]?1:.5;
const mile=l=>2.09**[25,50,100,200,300].filter(x=>l>=x).length*2**Math.max(0,Math.floor((l-300)/100));
const nextMile=l=>[25,50,100,200,300].find(x=>l<x)||(Math.floor(l/100)+1)*100;
const deptRate=i=>S.lv[i]*DEPTS[i].r*mile(S.lv[i])*(S.brk&&S.brk.i===i?.5:1);
const baseRate=()=>DEPTS.reduce((s,_,i)=>s+deptRate(i),0)*effMul('prod')*achMul();
const boosting=()=>S.bt>0;
const morMul=()=>has('mor')&&S.mor>=80?1.25:1;
const rate=()=>baseRate()*(boosting()?S.bx:1)*morMul();
const income=()=>rate()*price();
/* level price: +17% per level up to level 200, then +G2 per level */
const CK=200,G2=1.10;
const cost=(i,n)=>{const c=DEPTS[i].c,a=S.lv[i],e=a+n,m=Math.max(0,Math.min(e,CK)-a),s=Math.max(a,CK),k=e-s;let t=m>0?c*1.17**a*(1.17**m-1)/.17:0;if(k>0)t+=c*1.17**CK*G2**(s-CK)*(G2**k-1)/(G2-1);return t;};
const stT=i=>STAGES[i][0]*12**(S.cn||0);const stageIdx=()=>STAGES.reduce((a,s,i)=>S.life>=stT(i)?i:a,0);

let AC=null,mGain=null;
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();}catch(e){return null}}if(AC.state==='suspended')AC.resume();return AC;}
function tone(f,d,type,v,when,f2){const a=ac();if(!a)return;const t=a.currentTime+(when||0),o=a.createOscillator(),g=a.createGain();o.type=type||'triangle';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.12,t+(tone.att||.01));g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.02);}
let NB=null;function nbuf(a){if(!NB){const n=a.sampleRate*2,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;NB=b;}return NB;}
function noise(d,v,when,ft,fq,q){const a=ac();if(!a)return;const t=a.currentTime+(when||0),src=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();src.buffer=nbuf(a);f.type=ft||'lowpass';f.frequency.value=fq||800;f.Q.value=q||.7;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+d);src.connect(f);f.connect(g);g.connect(a.destination);src.start(t,Math.random()*1.5);src.stop(t+d+.02);}
function buzz(ms){try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}}
const SFX={tap:()=>{const f=[523,587,659,784,880][Math.random()*5|0];tone.att=.006;tone(f,.16,'sine',.06,0,f*1.18);tone(f*2,.08,'sine',.012);tone.att=.01;},buy:()=>{tone.att=.01;tone(660,.14,'sine',.05);tone(880,.18,'sine',.045,.08)},ship:()=>{tone.att=.01;tone(523,.22,'sine',.06);tone(784,.32,'sine',.06,.16)},
  badge:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.22,'sine',.06,i*.08)),win:()=>[392,523,659,784,1047].forEach((f,i)=>tone(f,.26,'sine',.055,i*.1)),
  fail:()=>tone(320,.35,'sawtooth',.06,0,150),pop:()=>tone(880,.06,'sine',.08,0,1200),bad:()=>tone(180,.2,'square',.08),
  acc:()=>{tone.att=.01;noise(.08,.05,0,'lowpass',500);tone(587,.12,'sine',.05,.02);tone(880,.22,'sine',.05,.1);},
  deliver:()=>{tone.att=.02;[[233,0],[233,.22]].forEach(([f,w])=>{tone(f,.18,'sawtooth',.018,w);tone(f*1.26,.18,'sawtooth',.014,w);});tone.att=.003;[1568,2093].forEach((f,i)=>tone(f,.35,'triangle',.035,.55+i*.07));noise(.12,.03,.55,'highpass',3000);tone.att=.01;},
  build:()=>{[0,.16,.32].forEach(w=>{noise(.09,.09,w,'lowpass',350,1.5);tone(140,.08,'sine',.05,w,90);});tone(784,.25,'sine',.04,.52);tone(1047,.35,'sine',.04,.62);},
  fanfare:()=>{tone.att=.02;[[523,0,.18],[659,.14,.18],[784,.28,.18],[1047,.42,.5]].forEach(([f,w,d])=>{tone(f,d,'triangle',.045,w);tone(f/2,d,'sine',.03,w);});tone.att=.01;},
  up:()=>{tone(784,.12,'sine',.035);tone(1175,.2,'sine',.035,.08);},
  down:()=>{tone(587,.14,'sine',.035);tone(392,.24,'sine',.035,.09);},
  late:()=>{tone.att=.02;tone(494,.2,'triangle',.04);tone(415,.32,'triangle',.04,.18);tone.att=.01;},
  open:()=>{tone.att=.01;[392,523,659,784].forEach((f,i)=>{tone(f,.18,'triangle',.05,i*.08);tone(f*2,.12,'sine',.015,i*.08);});tone(1047,.6,'triangle',.055,.34);tone(1568,.5,'sine',.02,.38);noise(.35,.04,.3,'highpass',2500);},
  mumble:()=>{tone.att=.008;const n=4+(Math.random()*4|0),b=150+Math.random()*40;for(let i=0;i<n;i++){const f=b*(1+Math.random()*.6);tone(f,.07,'triangle',.05,i*.085,f*(Math.random()<.5?.8:1.25));}tone.att=.01;}};
function sfx(k,vib){if(!S.snd)return;SFX[k]();if(vib)buzz(vib);}
let musT=0,beat=0;const MEL=[4,null,7,null,9,null,7,4,2,null,null,null,0,null,2,4,7,null,9,null,12,null,9,7,4,null,null,null,2,null,null,null],CH=[0,-3,-7,-5];
let musBuf=null,musSrc=null,musG=null,musLoading=false,musFail=false;const MUS_LOOP=111.147,MUSV=.45;
function musLoad(){if(musBuf||musLoading||musFail||!S.mus)return;const a=ac();if(!a)return;musLoading=true;
  fetch('anavatan.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer();}).then(b=>new Promise((res,rej)=>a.decodeAudioData(b,res,rej))).then(buf=>{musBuf=buf;musLoading=false;if(S.mus)music(true);}).catch(()=>{musLoading=false;musFail=true;});}
function bufStart(){const a=ac();if(!a||!musBuf||musSrc)return;musG=a.createGain();musG.gain.value=0;musG.connect(a.destination);const sr=a.createBufferSource();sr.buffer=musBuf;sr.loop=true;sr.loopStart=0;sr.loopEnd=Math.min(musBuf.duration,MUS_LOOP);sr.connect(musG);sr.start();musSrc=sr;musG.gain.setTargetAtTime(document.hidden?0:MUSV,a.currentTime,.8);}
function bufStop(){if(!musSrc)return;const g=musG,sr=musSrc;musSrc=null;musG=null;try{g.gain.setTargetAtTime(0,AC.currentTime,.25);}catch(e){}setTimeout(()=>{try{sr.stop();}catch(e){}},1200);}
function music(on){if(!on){bufStop();musicSynth(false);return;}if(musBuf){musicSynth(false);bufStart();}else{musicSynth(true);musLoad();}}
function musicSynth(on){clearInterval(musT);musT=0;if(!on)return;musT=setInterval(()=>{if(!S.mus||document.hidden)return;tone.att=.12;
  const n=MEL[beat%32];if(n!==null&&Math.random()>.12)tone(262*2**(n/12),1.6,'sine',.028);
  const st=stageIdx(),r=CH[(beat/8|0)%4];
  if(beat%8===0){[0,7,16].forEach(k=>tone(131*2**((r+k)/12),4.2,'sine',.018));if(st>=4)[12,19,24].forEach(k=>{tone(131*2**((r+k)/12)*1.003,4.4,'sine',.007);tone(131*2**((r+k)/12)*.997,4.4,'sine',.007);});}
  if(st>=1&&beat%4===0){tone.att=.04;tone(65.4*2**(r/12)*(beat%8?1.5:1),1.1,'sine',.045);}
  if(st>=2&&beat%2===1&&Math.random()>.25){tone.att=.004;const k=[0,4,7,12,16][(beat*7)%5];tone(523*2**((r+k)/12),.5,'triangle',.009);}
  if(st>=3){if(beat%2===0)noise(.05,beat%4?.006:.01,0,'highpass',6000);if(beat%8===4)noise(.12,.012,0,'bandpass',1800,2);}
  tone.att=.01;beat++;},560);}
/* ---------- ambience ---------- */
let ambNodes=null,ambT=0;
function amb(on){const a=AC;if(ambNodes){const t=a.currentTime;ambNodes.g.gain.setTargetAtTime(0,t,.4);const n=ambNodes;setTimeout(()=>{try{n.src.stop();n.o.stop();}catch(e){}},1500);ambNodes=null;}clearInterval(ambT);ambT=0;
  if(!on)return;const c=ac();if(!c)return;const src=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),o=c.createOscillator(),og=c.createGain();
  src.buffer=nbuf(c);src.loop=true;f.type='lowpass';f.frequency.value=220;o.type='sine';o.frequency.value=55;og.gain.value=.25;
  src.connect(f);f.connect(g);o.connect(og);og.connect(g);g.connect(c.destination);g.gain.value=0;g.gain.setTargetAtTime(.05,c.currentTime,.8);src.start();o.start();ambNodes={src,o,g};
  ambT=setInterval(()=>{if(!S.amb||document.hidden)return;const nb=S.lv.filter(l=>l>0).length,st=stageIdx();
    if(Math.random()<.25+nb*.1)noise(.03,.012+Math.random()*.008,Math.random()*.5,'bandpass',2500+Math.random()*1500,4);
    if(nb>=3&&Math.random()<.08)noise(.5,.012,0,'highpass',2500);
    if(st>=2&&Math.random()<.05){tone(420,.12,'sine',.008);}
  },700);}
document.addEventListener('visibilitychange',()=>{if(musG&&AC)musG.gain.setTargetAtTime(document.hidden||!S.mus?0:MUSV,AC.currentTime,.3);if(ambNodes&&AC)ambNodes.g.gain.setTargetAtTime(document.hidden||!S.amb?0:.05,AC.currentTime,.3);});
function optsUI(){$('sndB').textContent='Sound: '+(S.snd?'on':'off');$('sndB').classList.toggle('on',S.snd);$('musB').textContent='Music: '+(S.mus?'on':'off');$('musB').classList.toggle('on',S.mus);$('ambB').textContent='Ambience: '+(S.amb?'on':'off');$('ambB').classList.toggle('on',!!S.amb);}
{const de=document.documentElement;let th=null;try{th=localStorage.getItem('pompaTheme');}catch(e){}
  const dark=()=>th?th==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
  const apply=()=>{de.dataset.theme=dark()?'dark':'light';$('thB').textContent='Dark mode: '+(dark()?'on':'off');$('thB').classList.toggle('on',dark());};
  apply();$('thB').addEventListener('click',()=>{th=dark()?'light':'dark';try{localStorage.setItem('pompaTheme',th);}catch(e){}apply();});}
$('langB').textContent=LANG==='tr'?'English':'Türkçe';$('langB').addEventListener('click',()=>{try{localStorage.setItem('pompaLang',LANG==='tr'?'en':'tr');}catch(e){}save();location.reload();});
let xMode='';
function xOpen(mode){xMode=mode;const ta=$('xTa');$('xfer').classList.add('on');$('xMsg').textContent='';
  if(mode==='exp'){save();ta.value=btoa(unescape(encodeURIComponent(JSON.stringify(S))));ta.readOnly=true;$('xGo').textContent='Copy';}
  else{ta.value='';ta.readOnly=false;$('xGo').textContent='Load';$('xMsg').textContent='Paste your save code above, then tap Load.';ta.focus();}}
$('expB').addEventListener('click',()=>xOpen('exp'));$('impB').addEventListener('click',()=>xOpen('imp'));
$('xGo').addEventListener('click',()=>{const ta=$('xTa');
  if(xMode==='exp'){const ok=()=>{$('xMsg').textContent='Copied! Now open the other version and tap Import progress.';};
    const manual=()=>{ta.focus();ta.select();ta.setSelectionRange(0,ta.value.length);$('xMsg').textContent='Select the text above and copy it.';};
    try{navigator.clipboard.writeText(ta.value).then(ok,manual);}catch(e){manual();}}
  else{try{const o=JSON.parse(decodeURIComponent(escape(atob(ta.value.replace(/\s+/g,'')))));if(!o||!Array.isArray(o.lv))throw 0;
      noSave=true;store.set('pompaFab',JSON.stringify(o));location.reload();}catch(e){$('xMsg').textContent='That code did not work. Check that you copied all of it.';}}});
$('sndB').addEventListener('click',()=>{S.snd=!S.snd;optsUI();if(S.snd)sfx('pop');save();});
$('musB').addEventListener('click',()=>{S.mus=!S.mus;optsUI();if(S.mus){ac();music(true);}else music(false);save();});
document.addEventListener('pointerdown',()=>{if(S.mus&&!musT&&!musSrc){ac();music(true);}if(S.amb&&!ambNodes){amb(true);}},{once:false});
$('ambB').addEventListener('click',()=>{S.amb=!S.amb;optsUI();amb(S.amb);save();});
function gain(m){S.money+=m;S.life+=m;S.earned+=m;}
function produce(p,tap){S.pumps+=p;if(ordBusy()){S.order.done+=p;if(tap)S.order.tw=(S.order.tw||0)+p;}else if(tap)gain(p*price()*divMul());else stEarn(p*price()*divMul());}
function boost(x,sec){S.bx=x;S.bt=sec;}

/* ---------- drawing ---------- */
function face(f,sz){const hair={cap:`<path d="M-15 -8 q15 -14 30 0 v-3 q-15 -10 -30 0z" fill="${f.h}"/><path d="M-17 -9 q17 -16 34 0 l6 2 h-46z" fill="#e0342b"/>`,
  long:`<path d="M-17 2 q-3 -24 17 -24 q20 0 17 24 l-4 0 q2 -16 -13 -17 q-15 1 -13 17z" fill="${f.h}"/>`,
  short:`<path d="M-15 -6 q2 -15 15 -15 q13 0 15 15 q-8 -6 -15 -6 q-8 0 -15 6z" fill="${f.h}"/>`,
  bun:`<circle cy="-21" r="7" fill="${f.h}"/><path d="M-15 -4 q0 -15 15 -15 q15 0 15 15 q-6 -8 -15 -8 q-9 0 -15 8z" fill="${f.h}"/>`}[f.t];
  return `<svg viewBox="-24 -30 48 54" width="${sz}" height="${sz}"><circle cy="-3" r="23" fill="#ffe6b8"/><path d="M-16 24 q16 -22 32 0z" fill="${f.law?'#1b1b1b':'#2f3e6e'}"/>${f.law?'<path d="M-5 11 l5 7 l5 -7z" fill="#fff"/>':''}<circle cy="-4" r="15" fill="${f.s}"/>${hair}${f.hs?'<path d="M-16 -4 q0 -19 16 -19 q16 0 16 19" stroke="#333" stroke-width="2.5" fill="none"/><rect x="-19" y="-8" width="6" height="9" rx="2" fill="#333"/><path d="M-16 1 q2 8 10 7" stroke="#333" stroke-width="1.6" fill="none"/><circle cx="-6" cy="8" r="1.8" fill="#333"/>':''}
  <circle cx="-5" cy="-4" r="2" fill="#222"/><circle cx="5" cy="-4" r="2" fill="#222"/>${f.g?'<g fill="none" stroke="#222" stroke-width="1.3"><circle cx="-5" cy="-4" r="4.2"/><circle cx="5" cy="-4" r="4.2"/><path d="M-1 -4h2"/></g>':''}
  ${f.m?`<path d="M-7 3 q7 -5 14 0 q-7 2 -14 0z" fill="${f.h}"/>`:''}<path d="M-4 5 q4 4 8 0" stroke="#7a2b20" stroke-width="1.6" fill="none"/></svg>`;}

const PUMP=`<rect x="-2" y="-6" width="90" height="6" rx="2" fill="#3d4a44"/>
<rect x="2" y="-36" width="42" height="28" rx="6" fill="#2f9e5b"/><g stroke="#1f6e40" stroke-width="2">${[10,17,24,31,38].map(x=>`<line x1="${x}" y1="-33" x2="${x}" y2="-11"/>`).join('')}</g>
<ellipse cx="4" cy="-22" rx="4" ry="13" fill="#1f6e40"/><rect x="8" y="-34" width="32" height="5" rx="2" fill="#7fd6a1" opacity=".6"/>
<rect x="6" y="-10" width="10" height="4" fill="#1f6e40"/><rect x="30" y="-10" width="10" height="4" fill="#1f6e40"/>
<rect x="44" y="-27" width="9" height="11" rx="2" fill="#9aa3a0"/>
<rect x="56" y="-50" width="14" height="12" fill="#2f9e5b"/><rect x="52" y="-54" width="22" height="5" rx="1.5" fill="#1f6e40"/>
<rect x="76" y="-31" width="10" height="13" fill="#2f9e5b"/><rect x="84" y="-35" width="5" height="21" rx="1.5" fill="#1f6e40"/>
<circle cx="63" cy="-24" r="17" fill="#2f9e5b" stroke="#1f6e40" stroke-width="2.5"/><circle cx="63" cy="-24" r="6" fill="#1f6e40"/><circle cx="58" cy="-30" r="4" fill="#7fd6a1" opacity=".55"/>
<rect x="54" y="-10" width="18" height="4" fill="#1f6e40"/>`;
const EROL=`<g class="bob"><rect x="-15" y="-30" width="11" height="28" rx="3" fill="#2b3555"/><rect x="4" y="-30" width="11" height="28" rx="3" fill="#2b3555"/>
<ellipse cx="-10" cy="-2" rx="10" ry="4.5" fill="#1b1b1b"/><ellipse cx="10" cy="-2" rx="10" ry="4.5" fill="#1b1b1b"/>
<ellipse cx="-30" cy="-52" rx="8" ry="18" fill="#2f3e6e" transform="rotate(12 -30 -52)"/><circle cx="-33" cy="-35" r="6.5" fill="#f1c09a"/>
<ellipse cy="-52" rx="29" ry="30" fill="#2f3e6e"/><path d="M-11 -78 L11 -78 L0 -44Z" fill="#fff"/><path d="M-4 -76 L4 -76 L7 -54 L0 -45 L-7 -54Z" fill="#e0342b"/>
<circle cx="0" cy="-36" r="2" fill="#1b2340"/><circle cx="0" cy="-27" r="2" fill="#1b2340"/>
<g class="wave"><ellipse cx="32" cy="-66" rx="7.5" ry="17" fill="#2f3e6e" transform="rotate(-35 32 -66)"/><circle cx="41" cy="-82" r="6.5" fill="#f1c09a"/></g>
<circle cx="-22" cy="-97" r="5" fill="#f1c09a"/><circle cx="22" cy="-97" r="5" fill="#f1c09a"/><circle cy="-99" r="22" fill="#f1c09a"/>
<ellipse cx="-19" cy="-102" rx="6" ry="9" fill="#4a3426"/><ellipse cx="19" cy="-102" rx="6" ry="9" fill="#4a3426"/><ellipse cx="-6" cy="-115" rx="6" ry="3" fill="#fff" opacity=".55"/>
<g class="ex-n"><path d="M-14 -108 q5 -4 10 0 M4 -108 q5 -4 10 0" stroke="#4a3426" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<ellipse cx="-8" cy="-100" rx="3" ry="3.8" fill="#222"/><ellipse cx="8" cy="-100" rx="3" ry="3.8" fill="#222"/><circle cx="-7" cy="-101.5" r="1" fill="#fff"/><circle cx="9" cy="-101.5" r="1" fill="#fff"/></g>
<g class="ex-h"><path d="M-14 -112 q5 -5 10 0 M4 -112 q5 -5 10 0" stroke="#4a3426" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M-11 -99 q3 -5 6 0 M5 -99 q3 -5 6 0" stroke="#222" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="-14" cy="-90" r="4.4" fill="#ff8a7a" opacity=".55"/><circle cx="14" cy="-90" r="4.4" fill="#ff8a7a" opacity=".55"/></g>
<g class="ex-s"><path d="M-15 -106 l10 3 M4 -110 q5 -5 10 -1" stroke="#4a3426" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M-11 -100 h6 M5 -100.5 h6" stroke="#222" stroke-width="2.6" stroke-linecap="round"/><circle cx="-6.5" cy="-100" r="1.3" fill="#222"/><circle cx="9.5" cy="-100.5" r="1.3" fill="#222"/></g>
<ellipse cy="-94" rx="3.8" ry="3.2" fill="#e2a37f"/><circle cx="-14" cy="-89" r="3.6" fill="#ff8a7a" opacity=".5"/><circle cx="14" cy="-89" r="3.6" fill="#ff8a7a" opacity=".5"/>
<path d="M0 -91 c-6 -5 -16 -5 -20 2 c7 1 13 2 20 0 c7 2 13 1 20 0 c-4 -7 -14 -7 -20 -2Z" fill="#4a3426"/>
<path class="ex-n" d="M-8 -85 q8 8 16 0" stroke="#7a2b20" stroke-width="2.5" fill="none" stroke-linecap="round"/><path class="ex-h" d="M-10 -86 q10 13 20 0z" fill="#7a2b20"/><path class="ex-s" d="M-6 -84 q6 -1 12 2" stroke="#7a2b20" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>`;

const OUT={hat:[['none','No hat',()=>true,''],['hard','Hard hat',()=>S.ach.length>=3,'Earn 3 badges'],['fez','Fez',()=>(S.bestFair||0)>=15,'15 deals at one fair'],['top','Top hat',()=>S.ach.length>=8,'Earn 8 badges']],
 glasses:[['none','No glasses',()=>true,''],['round','Round glasses',()=>S.tdone>=5,'Finish 5 daily tasks'],['sun','Sunglasses',()=>S.ach.length>=5,'Earn 5 badges']],
 suit:[['navy','Navy suit',()=>true,''],['green','Green suit',()=>S.ipo>=1,'Do your first IPO'],['grey','Grey suit',()=>S.ach.length>=10,'Earn 10 badges'],['white','White suit',()=>S.ipo>=1&&S.own>=1,'Buy back to 100% after IPO']]};
const SUIT={navy:['#2f3e6e','#2b3555'],green:['#2f7d4f','#245f3c'],grey:['#6b7280','#4b5260'],white:['#e9e4da','#bdb5a6']};
const HAT={none:'',hard:'<path d="M-23 -110 Q-22 -134 0 -135 Q22 -134 23 -110Z" fill="#ffc23d"/><rect x="-28" y="-112" width="56" height="6" rx="3" fill="#f0a500"/><rect x="-3" y="-134" width="6" height="22" fill="#f0a500"/>',
 fez:'<path d="M-14 -116 L-11 -142 L11 -142 L14 -116Z" fill="#c0182b"/><ellipse cy="-142" rx="11" ry="3" fill="#a01424"/><path d="M0 -142 q8 4 10 16" stroke="#111" stroke-width="2" fill="none"/><circle cx="10" cy="-125" r="2.5" fill="#111"/>',
 top:'<rect x="-15" y="-152" width="30" height="34" rx="2" fill="#1b1b1b"/><rect x="-15" y="-127" width="30" height="6" fill="#e0342b"/><ellipse cy="-118" rx="26" ry="5" fill="#1b1b1b"/>'};
const GLS={none:'',sun:'<rect x="-17" y="-106" width="14" height="10" rx="4" fill="#111"/><rect x="3" y="-106" width="14" height="10" rx="4" fill="#111"/><path d="M-3 -102h6" stroke="#111" stroke-width="2"/><rect x="-14" y="-104" width="5" height="2" fill="#fff" opacity=".4"/>',
 round:'<g fill="none" stroke="#3a2a20" stroke-width="2"><circle cx="-8" cy="-100" r="7"/><circle cx="8" cy="-100" r="7"/><path d="M-1 -100h2M-15 -101l-6 -2M15 -101l6 -2"/></g>'};
function erol(o){o=o||S.out||{};const c=SUIT[o.suit]||SUIT.navy;return EROL.split('#2f3e6e').join(c[0]).split('#2b3555').join(c[1]).replace(/<\/g>$/,(GLS[o.glasses]||'')+(HAT[o.hat]||'')+'</g>');}
const GOLD=EROL.replace(/fill="#[0-9a-fA-F]{3,6}"/g,'fill="#d4a017"').replace(/stroke="#[0-9a-fA-F]{3,6}"/g,'stroke="#9c7410"').replace('class="bob"','').replace('class="wave"','');
const DECO=[{n:'Flower beds',c:5e4},{n:'Shade tree',c:2e6},{n:'Company flag',c:5e7},{n:'Fountain',c:1e9},{n:'Delivery truck',c:3e10},{n:'Solar roof',c:1e12},{n:'Golden Erol statue',c:2e13}];
const hasD=i=>(S.deco||[]).includes(i);
const SC={ground:'#e8b15a',ground2:'#d99a45',roof:'#7b2e22',hall:'#c9503a',win:'#ffe7a3'};
const DX=[[10,140],[372,470],[482,612],[624,714],[726,832],[844,922]];
let WINS=[];
function winR(x,y,w,h){WINS.push([x,y,w,h]);return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="${SC.win}"/>`;}
function hall(x,w,h,col,roof){const top=170-h;let win='';for(let wx=x+10;wx<x+w-14;wx+=20)win+=winR(wx,top+14,12,12);
  let saw='';const n=Math.max(2,Math.round(w/30)),sw=w/n;for(let i=0;i<n;i++)saw+=`L${x+i*sw} ${top} L${x+i*sw} ${top-14} L${x+(i+1)*sw} ${top} `;
  return `<path d="M${x} ${top} ${saw} L${x+w} ${top}Z" fill="${roof||SC.roof}"/><rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${col}"/>${win}<rect x="${x+w/2-10}" y="146" width="20" height="24" rx="2" fill="${roof||SC.roof}"/>`;}
function chimney(x,top,spark){return `<rect x="${x}" y="${top}" width="12" height="${170-top}" fill="#6b5a52"/><rect x="${x-2}" y="${top}" width="16" height="5" fill="#4b3d37"/>
  <circle class="smoke" cx="${x+6}" cy="${top-6}" r="6" fill="#ddd"/><circle class="smoke" style="animation-delay:-1.5s" cx="${x+8}" cy="${top-8}" r="5" fill="#ddd"/>`+
  (spark?[0,1,2].map(k=>`<circle class="spark" style="animation-delay:-${k*.4}s" cx="${x+4+k*2}" cy="${top-2}" r="1.3" fill="#ffb02e"/>`).join(''):'');}
const tier=l=>l>=50?3:l>=25?2:l>=10?1:0;
const hit=(i,x,y,w,h)=>`<rect class="hitb" x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/>`;
function gear(cx,cy,r){return `<g transform="translate(${cx} ${cy})"><g class="spin"><circle r="${r}" fill="#9aa3a0" stroke="#4b5260" stroke-width="1.5"/>${[0,60,120].map(a=>`<rect x="${-r}" y="-1" width="${2*r}" height="2" fill="#4b5260" transform="rotate(${a})"/>`).join('')}<circle r="${r*.3}" fill="#4b5260"/></g></g>`;}
function bMachining(t){const [x]=DX[1];let s=hall(x,96,54,'#b5453a');s+=`<rect x="${x+8}" y="${170-54+30}" width="${80}" height="20" rx="2" fill="#3b2a24"/>`;
  for(let k=0;k<=Math.min(2,t);k++)s+=gear(x+22+k*26,170-54+40,7);return s+hit(1,x,100,96,70);}
function bAssembly(t){const [x]=DX[2],w=130,h=60,top=170-h;let s=hall(x,w,h,'#c0623f');
  s+=`<rect x="${x+10}" y="${top+28}" width="${w-20}" height="28" rx="2" fill="#3b2a24"/><rect x="${x+12}" y="${top+50}" width="${w-24}" height="4" fill="#6b5a52"/>`;
  s+=`<g clip-path="url(#acl)"><g class="belt">${[0,1,2,3].map(k=>`<use href="#pmp" x="${x+4+k*36}" y="${top+51}"/>`).join('')}</g></g>`;
  for(let k=0;k<=Math.min(2,t);k++){const ax=x+30+k*36;s+=`<rect x="${ax-4}" y="${top+44}" width="8" height="6" fill="#ffc23d"/><g transform="translate(${ax} ${top+44})"><g class="swing" style="animation-delay:-${k*.5}s"><rect x="-1.6" y="-14" width="3.2" height="14" fill="#ffc23d"/><rect x="-3" y="-16" width="6" height="3" fill="#4b5260"/></g></g>`;}
  return s+hit(2,x,90,w,80);}
function bTest(t){const [x]=DX[3];let s='';const tst=!!(S.order&&S.order.kind==='hotel'&&S.order.stage==='test');const tanks=t>=2?2:1;
  for(let k=0;k<tanks;k++){const tx=x+4+k*26;s+=`<rect x="${tx}" y="128" width="24" height="42" fill="#6d8fa8"/><ellipse cx="${tx+12}" cy="128" rx="12" ry="4" fill="#8fb0c8"/><rect x="${tx+2}" y="138" width="20" height="3" fill="#56778f"/>`;}
  const px=x+56;s+=`<rect x="${px-4}" y="158" width="40" height="4" fill="#4b5260"/><g transform="translate(${px} 162) scale(.32)">${PUMP}</g>`;
  s+=`<path class="flow" d="M${px+30} 146 q-8 -22 -${px+30-(x+16)} -18" stroke="#6cc3ea" stroke-width="2.2" fill="none"/>`;
  s+=`<rect x="${px+30}" y="146" width="3" height="14" fill="#4b5260"/><g transform="translate(${px+31} 136)"><circle r="8" fill="#fff" stroke="#4b5260" stroke-width="2"/><path d="M-5 3 A6 6 0 1 1 5 3" stroke="#e0342b" stroke-width="1.2" fill="none"/>${tst||tPass?`<path d="M4.3 -2.5 L6.9 -4" stroke="#2f9e5b" stroke-width="1.6"/><g id="tbN" transform="rotate(${tPass?60:-130})">`:'<g class="needle">'}<rect x="-.7" y="-6" width="1.4" height="6" fill="#222"/></g><circle r="1.4" fill="#222"/></g>`;
  if(tst||tPass){s+=`<path class="flow" d="M${px+8} 152 q-14 -44 -${px+8-(x+12)} -26" stroke="#4fb3e8" stroke-width="4" fill="none" opacity=".9"/>${[0,1,2,3].map(k=>`<circle class="blink" style="animation-duration:${.5+k*.15}s" cx="${x+10+k*5}" cy="${124-k%2*3}" r="1.4" fill="#bfe6ff"/>`).join('')}<rect x="${x+13}" y="118" width="6" height="6" fill="#4b5260"/>${tPass?`<circle cx="${x+16}" cy="114" r="12" fill="#3fe08a" opacity=".3"/><circle cx="${x+16}" cy="114" r="6" fill="#3fe08a"/>`:`<circle class="blinkL" cx="${x+16}" cy="115" r="4.5" fill="#ffb020"/>`}`;}
  else if(S.tl)s+=`<rect x="${x+13}" y="119" width="5" height="5" fill="#4b5260"/><circle cx="${x+15.5}" cy="117" r="4.5" fill="#3fe08a" opacity=".22" class="beacon"/><circle cx="${x+15.5}" cy="117" r="2.4" fill="#3fe08a"/>`;
  if(t>=1)s+=`<line x1="${x+84}" y1="170" x2="${x+84}" y2="112" stroke="#9aa3a0" stroke-width="2"/><path d="M${x+84} 113 h-14 l3 5 l-3 5 h14z" fill="#2f9e5b"/>`;
  return s+hit(3,x,105,92,65);}
function bShip(t){const [x]=DX[4],w=106,h=36,top=170-h;let s=`<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="#8a6a52"/><rect x="${x-3}" y="${top-5}" width="${w+6}" height="6" fill="${SC.roof}"/>`;
  const doors=2+Math.min(2,t);for(let k=0;k<doors;k++){const dx=x+8+k*(w-16)/doors;s+=`<rect x="${dx}" y="${top+10}" width="${(w-16)/doors-6}" height="${h-10}" fill="#4b3d37"/><g stroke="#6b5a52" stroke-width="1">${[0,1,2,3].map(r=>`<line x1="${dx}" y1="${top+14+r*5}" x2="${dx+(w-16)/doors-6}" y2="${top+14+r*5}"/>`).join('')}</g>`;}
  s+=`<rect x="${x+w/2-18}" y="${top-17}" width="36" height="11" rx="2" fill="#fff" stroke="#2f9e5b" stroke-width="1.2"/><text x="${x+w/2}" y="${top-9}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="7" fill="#2f9e5b">${LANG==='tr'?'SEVKİYAT':'SHIPPING'}</text>`;
  return s+hit(4,x,top-18,w,h+18);}
function bDealer(t){const [x]=DX[5],w=70,h=78+t*14,top=170-h;let s=`<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="#3d5a80"/>`;
  for(let r=0;r<Math.floor((h-14)/13);r++)for(let c=0;c<4;c++)s+=winR(x+7+c*15,top+8+r*13,9,7);
  s+=`<line x1="${x+w/2}" y1="${top}" x2="${x+w/2}" y2="${top-16}" stroke="#9aa3a0" stroke-width="2"/><circle class="blink" cx="${x+w/2}" cy="${top-17}" r="2.4" fill="#e0342b"/>`;
  s+=`<g transform="translate(${x+w-8} ${top-8})"><circle r="7" fill="#2b6cb0" stroke="#fff" stroke-width="1.4"/><g class="spin" style="animation-duration:6s"><ellipse rx="3" ry="7" fill="none" stroke="#fff" stroke-width="1"/></g><line x1="-7" y1="0" x2="7" y2="0" stroke="#fff" stroke-width="1"/></g>`;
  return s+hit(5,x,top-20,w,h+20);}
function worker(x,y,col,dist,dur,delay){return `<g class="walk" style="--x:${dist}px;--d:${dur}s;animation-delay:-${delay}s"><g transform="translate(${x} ${y})"><rect x="-1.6" y="-7" width="3.2" height="5" rx="1" fill="${col}"/><line x1="-1" y1="-2" x2="-1.4" y2="1" stroke="#2b3555" stroke-width="1.2"/><line x1="1" y1="-2" x2="1.4" y2="1" stroke="#2b3555" stroke-width="1.2"/><circle cy="-9" r="2" fill="#f1c09a"/><path d="M-2.4 -9.4 a2.4 2.4 0 0 1 4.8 0z" fill="#ffc23d"/></g></g>`;}
function forklift(x,y,dist){return `<g class="walk" style="--x:${dist}px;--d:9s"><g transform="translate(${x} ${y})"><rect x="0" y="-8" width="11" height="6" rx="1" fill="#ffc23d"/><rect x="2" y="-13" width="5" height="5" fill="none" stroke="#4b3d37" stroke-width="1"/><rect x="11" y="-14" width="1.5" height="12" fill="#4b3d37"/><rect x="11" y="-4" width="6" height="1.4" fill="#4b3d37"/><rect x="12" y="-9" width="5" height="5" fill="#a5754a"/><circle cx="3" cy="-1" r="1.8" fill="#222"/><circle cx="9" cy="-1" r="1.8" fill="#222"/></g></g>`;}
function truck(x,dist,dur,delay){return `<g class="drive" style="--x:${dist}px;--d:${dur}s;animation-delay:-${delay}s"><g transform="translate(${x} 0)"><rect x="0" y="194" width="34" height="13" rx="2" fill="#fff" stroke="#2f9e5b" stroke-width="1.2"/><text x="17" y="203" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="6.5" fill="#2f9e5b">PUMPZ</text><path d="M34 198 h9 l6 5 v4 h-15z" fill="#2f9e5b"/><circle cx="8" cy="208" r="3.2" fill="#222"/><circle cx="26" cy="208" r="3.2" fill="#222"/><circle cx="42" cy="208" r="3.2" fill="#222"/></g></g>`;}
function tod(){const h=new Date().getHours();return h>=20||h<5?'night':h<8?'dawn':h<17?'day':'eve';}
const SKY={day:['#ffcf6e','#fff0cf'],dawn:['#ffb48a','#ffe6c8'],eve:['#ff8a5c','#ffd09a'],night:['#2a2a62','#6a4a86']};
function camW(){const st=stageIdx();let w=360;S.lv.forEach((l,i)=>{if(l>0&&i>0)w=Math.max(w,DX[i][1]+18);});if(st>=4)w=Math.max(w,1000);if((S.acqC||[]).length||campList().length)w=Math.max(w,1000+(S.acqC||[]).length*74+campList().length*70+12);return w;}
const ZW=560;let camX=0,camV=0,camAnim=0,camAll=false,camHold=0,camFocusX=null,camFocusT=0,lastOpen='',lastSt=-1,camTo0=null;
try{const pc=localStorage.getItem('pompaCam');camAll=pc?pc==='all':innerWidth>=900;}catch(e){camAll=innerWidth>=900;}
function camGo(x,v){const h=v*215/360,y0=170-(.79+Math.min(.08,(v-360)/640*.08))*h;$('svg').setAttribute('viewBox',`${x.toFixed(1)} ${y0.toFixed(1)} ${v.toFixed(1)} ${h.toFixed(1)}`);}
const camZoomable=()=>camW()>ZW+40;
function camTarget(){const fw=camW();if(camAll||!camZoomable())return{x:0,v:fw};let cx=200;const o=S.order,now=performance.now();
  if(camFocusX!=null&&now<camFocusT)cx=camFocusX;else if(o&&o.kind==='hotel'&&(o.stage==='test'||(o.done>=o.need&&o.wait<=0)))cx=(DX[3][0]+DX[3][1])/2;
  return{x:Math.max(0,Math.min(fw-ZW,cx-ZW/2)),v:ZW};}
function camTo(t,anim){camTo0=t;cancelAnimationFrame(camAnim);if(!anim||!camV||matchMedia('(prefers-reduced-motion: reduce)').matches){camX=t.x;camV=t.v;camGo(camX,camV);return;}
  const ax=camX,av=camV,t0=performance.now(),step=n=>{const k=Math.min(1,(n-t0)/1400),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;camX=ax+(t.x-ax)*e;camV=av+(t.v-av)*e;camGo(camX,camV);if(k<1)camAnim=requestAnimationFrame(step);else camTo0=null;};camAnim=requestAnimationFrame(step);}
function camUpdate(anim){const b=$('camB');if(b){b.style.display=camZoomable()?'':'none';b.textContent=camAll?'🔍 Zoom':'⤢ All';}
  if(pan&&pan.on)return;if(performance.now()<camHold)return;const t=camTarget();if(camTo0&&Math.abs(camTo0.x-t.x)<1&&Math.abs(camTo0.v-t.v)<1)return;if(Math.abs(camX-t.x)<1&&Math.abs(camV-t.v)<1)return;camTo(t,anim);}
let pan=null,panned=false;
let drawnStage=-1;
function drawScene(){Object.assign(SC,PAL[(S.cn||0)%3]);const st=stageIdx(),T=tod(),key=[(S.order&&S.order.kind==='hotel'&&S.order.stage==='test')?'T':'',tPass?'P':'',(S.sky||[]).join('.'),(S.acqC||[]).join('.')+LANG+campList().join('.')+(()=>{const bi=balInfo();return 'w'+bi.w+(bi.r<.35?4:bi.r<.6?3:2);})()+((S.alb||[]).some(e=>e.tt==='hotel')?'H':'')+(offLv('hr')+offLv('log')+offLv('pur')>0?'O':''),S.skyIntro||'',S.tl?1:0,S.cn||0,st,T,S.order?'o'+(S.order.kind==='hotel'?ttOf(S.order).p:S.order.p):'',S.prod.lastIndexOf(true),(S.deco||[]).join('.'),JSON.stringify(S.out),nyOn()?'X':'',(S.wdeco||[]).join('.'),S.lv.map(l=>l>0?tier(l)+1:0).join(''),Math.min(3,1+Math.floor(S.lv[4]/25))].join('|');
  if(key===drawnStage)return;const first=drawnStage===-1;drawnStage=key;WINS=[];
  const SHOW=(S.order?PRODUCTS[S.order.kind==='hotel'?ttOf(S.order).p:S.order.p]:PRODUCTS[S.prod.lastIndexOf(true)]).g();
  const sk=SKY[T],cel=T==='night'?`<circle cx="318" cy="36" r="15" fill="#f3ecd2"/><circle cx="312" cy="31" r="15" fill="${sk[0]}" opacity=".35"/>`+[[40,30],[90,18],[150,40],[210,22],[260,50],[120,64],[30,70]].map(([a,b])=>`<circle class="blink" style="animation-duration:${2+a%3}s" cx="${a}" cy="${b}" r="1.2" fill="#fff"/>`).join('')
    :T==='day'?`<circle cx="320" cy="34" r="18" fill="#fff6c8" opacity=".9"/>`:T==='dawn'?`<circle cx="40" cy="96" r="20" fill="#fff1c2"/>`:`<circle cx="318" cy="100" r="22" fill="#ffd27a"/>`;
  const clouds=T==='night'?'':[[60,40,1],[210,26,.8],[300,64,.7]].map(([cx,cy,sz],k)=>`<g class="cloud" style="animation-delay:-${k*9}s"><g transform="translate(${cx} ${cy}) scale(${sz})"><ellipse rx="18" ry="7" fill="#fff" opacity=".75"/><ellipse cx="10" cy="-4" rx="10" ry="7" fill="#fff" opacity=".75"/></g></g>`).join('');
  $('bg').innerHTML=`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sk[0]}"/><stop offset="1" stop-color="${sk[1]}"/></linearGradient></defs><rect width="360" height="215" fill="url(#sk)"/>${cel}${clouds}<path d="M0 132 Q40 104 90 118 T190 110 T290 116 T360 106 V215 H0z" fill="${T==='night'?'#3a3266':'#e9a25a'}" opacity=".55"/><path d="M0 146 Q60 124 130 138 T260 132 T360 136 V215 H0z" fill="${T==='night'?'#2c2752':'#d98f48'}" opacity=".55"/>`;
  let b='';
  if(st>=3)b+=[400,470,560,650,760,860].map((x,k)=>`<rect x="${x}" y="${104+k%2*10}" width="${60+k%3*12}" height="${66-k%2*10}" fill="#c99a62" opacity=".45"/>`).join('');
  b+=skyB(T);
  b+=`<path d="M-200 150 q120 -34 240 -6 t260 -8 t260 2 t260 -6 t240 4 V172 H-200z" fill="${SC.ground2}" opacity=".5"/>`;
  {const cv=(S.cn||0)%3;if(cv===1)b+=[[150,.9],[352,1],[468,.8],[930,1.1]].map(([x,z])=>`<g transform="translate(${x} 170) scale(${z})"><rect x="-3" y="-22" width="6" height="22" rx="3" fill="#4f8a3c"/><rect x="-10" y="-17" width="4" height="10" rx="2" fill="#4f8a3c"/><rect x="6" y="-20" width="4" height="10" rx="2" fill="#4f8a3c"/></g>`).join('');
   else if(cv===2)b+=[[150,1],[356,.9],[470,1.1],[932,1]].map(([x,z])=>`<g transform="translate(${x} 171) scale(${z})"><path d="M0 -28 L10 -6 H-10Z" fill="#2f6b4f"/><path d="M0 -28 L5 -17 H-5Z" fill="#fff"/><rect x="-1.5" y="-6" width="3" height="6" fill="#6b4a2b"/></g>`).join('');}
  if(st>=4)b+=`<g class="bld" data-dept="5"><rect x="940" y="20" width="46" height="150" fill="#2f4a6e"/>${Array.from({length:10},(_,r)=>[0,1,2].map(c=>winR(946+c*13,28+r*13,8,7)).join('')).join('')}<circle cx="963" cy="12" r="9" fill="#2b6cb0" stroke="#fff" stroke-width="2"/><rect x="944" y="150" width="38" height="10" rx="2" fill="#fff"/><text x="963" y="158" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="7" fill="#e0342b">${LANG==='tr'?'PUMPZ MERKEZ':'PUMPZ HQ'}</text></g>`;
  b+=campus();b+=campB();if(offLv('hr')+offLv('log')+offLv('pur')>0)b+=offBld();
  const W=[95,120,125,130,135][st],Hh=[44,62,66,70,74][st],top=170-Hh,t0=tier(S.lv[0]);
  let f='';if(S.lv[0]>0)f+=chimney(30,62-t0*6,true);if(t0>=2||st>=3)f+=chimney(54,72,true);
  f+=hall(16,W,Hh,SC.hall)+wallPic(W,Hh);if(S.lv[0]>0)f+=`<rect class="glow" x="${16+W/2-9}" y="149" width="18" height="21" rx="2" fill="#ff7a1a"/>`;
  if(hasD(5))for(let x=20;x<16+W-16;x+=20)f+=`<path d="M${x} ${top-3} l6 -11 h12 l-6 11z" fill="#24407a" stroke="#9fb4e0" stroke-width=".8"/>`;
  f+=`<rect x="${16+W/2-40}" y="${top-34}" width="80" height="18" rx="4" fill="#fff" stroke="#e0342b" stroke-width="2"/><text x="${16+W/2}" y="${top-21}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="11" fill="#e0342b">PUMPZ</text>`;
  b+=`<g class="bld" data-dept="0">${f}${S.lv[0]>0?hit(0,16,top-34,W,Hh+34):''}</g>`;
  const B=[null,bMachining,bAssembly,bTest,bShip,bDealer];for(let i=1;i<6;i++)if(S.lv[i]>0)b+=`<g class="bld" data-dept="${i}">${B[i](tier(S.lv[i]))}</g>`;b+=crates(balInfo(),W);
  if(hasD(1))b+='<rect x="229" y="140" width="7" height="28" fill="#7b4a2a"/><circle cx="222" cy="136" r="10" fill="#2f8a44"/><circle cx="243" cy="136" r="10" fill="#2f8a44"/><circle cx="232" cy="126" r="15" fill="#3f9d4f"/>';
  if(hasD(6))b+=`<rect x="248" y="154" width="22" height="14" fill="#b8b0a3"/><rect x="246" y="152" width="26" height="4" fill="#cfc8bb"/><g transform="translate(259 152) scale(.3)">${GOLD}</g>`;
  if(hasD(2))b+='<line x1="352" y1="168" x2="352" y2="90" stroke="#9aa3a0" stroke-width="3"/><circle cx="352" cy="89" r="2.5" fill="#ffc23d"/><path d="M350 93 h-26 l4 9 l-4 9 h26z" fill="#2f9e5b"/><text x="338" y="106" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="9" fill="#fff">PZ</text>';
  const open=S.lv.filter(l=>l>0).length,WK=['#2f3e6e','#e0342b','#2f9e5b','#2b6cb0','#7b3fa0','#d4a017'];
  let mv='';for(let k=0;k<Math.min(6,open+(st>=1?1:0));k++){const x0=[150,390,500,640,740,860][k]||200;mv+=worker(x0,176+k%2*3,WK[k],30+k*8,4+k*.7,k*1.3);}
  if(S.lv[2]>0)mv+=forklift(470,182,90);
  let tr='';if(S.lv[4]>0){const n=Math.min(3,1+Math.floor(S.lv[4]/25));for(let k=0;k<n;k++)tr+=truck(730,700,9+k,k*3.2);}
  const lit=WINS.map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="#ffd36b"/>`).join('');
  const sc=$('scene');sc.dataset.tod=T;
  $('svg').innerHTML=`<defs><g id="pmp" transform="scale(.27)">${PUMP}</g><clipPath id="bc"><rect x="0" y="170" width="178" height="30"/></clipPath><clipPath id="acl"><rect x="${DX[2][0]+12}" y="100" width="106" height="70"/></clipPath></defs>
  ${b}<rect x="-300" y="168" width="1700" height="600" fill="${SC.ground}"/>${nyOn()?nySnow(W,top):''}${wkDecoSvg()}${S.lv[4]>0||st>=2?`<rect x="356" y="198" width="1100" height="16" fill="#a9a29a"/><g stroke="#fff" stroke-width="1.4" stroke-dasharray="8 8"><line x1="356" y1="206" x2="1456" y2="206"/></g>`:''}
  <rect x="6" y="186" width="174" height="8" rx="4" fill="#4b3d37"/>
  ${hasD(0)?'<rect x="6" y="207" width="62" height="7" rx="3" fill="#7b4a2a"/>'+[12,22,32,42,52,62].map((x,i)=>`<line x1="${x}" y1="208" x2="${x}" y2="201" stroke="#2f7d4f" stroke-width="1.5"/><circle cx="${x}" cy="200" r="3.6" fill="${['#e0342b','#ffc23d','#ff8fb1'][i%3]}"/><circle cx="${x}" cy="200" r="1.2" fill="#fff6c8"/>`).join(''):''}
  ${hasD(3)?'<ellipse cx="98" cy="209" rx="20" ry="5" fill="#9aa3a0"/><ellipse cx="98" cy="208" rx="16" ry="3" fill="#6cc3ea"/><rect x="96" y="198" width="4" height="10" fill="#9aa3a0"/><path class="spray" d="M98 198 q-8 -6 -14 8 M98 198 q8 -6 14 8 M98 198 v-4" stroke="#6cc3ea" stroke-width="2" fill="none"/>':''}
  ${hasD(4)?'<rect x="128" y="197" width="34" height="14" rx="2" fill="#fff" stroke="#2f9e5b" stroke-width="1.5"/><text x="145" y="207" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="9" fill="#2f9e5b">PZ</text><path d="M162 201 h10 l6 5 v5 h-16z" fill="#2f9e5b"/><rect x="166" y="203" width="6" height="3" fill="#cfe9ff"/><circle cx="136" cy="212" r="3.5" fill="#222"/><circle cx="154" cy="212" r="3.5" fill="#222"/><circle cx="172" cy="212" r="3.5" fill="#222"/>':''}
  ${tr}${mv}
  <g id="ship" class="ship"><g class="cargo"></g><rect x="0" y="192" width="40" height="16" rx="2" fill="#fff" stroke="#2f9e5b" stroke-width="1.5"/><text x="20" y="203" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="8" fill="#2f9e5b">PUMPZ</text><path d="M40 197 h11 l7 6 v5 h-18z" fill="#2f9e5b"/><rect x="44" y="199" width="7" height="4" fill="#cfe9ff"/><circle cx="9" cy="209" r="4" fill="#222"/><circle cx="29" cy="209" r="4" fill="#222"/><circle cx="50" cy="209" r="4" fill="#222"/></g>
  <g clip-path="url(#bc)"><g class="belt" id="belt">${Array.from({length:5},(_,i)=>`<use href="#pmp" x="${-50+i*70}" y="187"/>`).join('')}</g></g>
  <ellipse cx="228" cy="209" rx="40" ry="4" fill="#0003"/><g transform="translate(190 209) scale(.84)"><g id="bigp" class="bigp">${SHOW}</g></g>
  <g transform="translate(305 208) scale(.82)"><g id="nec" style="cursor:pointer">${erol()}</g></g>
  <rect class="tint" x="-300" y="-900" width="1800" height="1800" fill="${T==='night'?'#120e33':T==='eve'?'#ff5a2a':'#ff9a6a'}"/><g class="lit">${lit}</g>`;
  {const op=S.lv.map(l=>l>0?1:0).join('');if(!first&&lastOpen){let nx=null;for(let i=1;i<6;i++)if(op[i]==='1'&&lastOpen[i]==='0')nx=(DX[i][0]+DX[i][1])/2;if(st>=4&&lastSt<4)nx=963;if(nx!=null){camFocusX=nx;camFocusT=performance.now()+5000;camHold=0;}}lastOpen=op;lastSt=st;}
  camUpdate(!first);
  if(erX)$('nec').classList.add(erX);
  $('nec').addEventListener('click',e=>{e.stopPropagation();S.nt++;jump();sfx('mumble');if(!$('bubble').classList.contains('on'))say(QUOTES[Math.random()*QUOTES.length|0],'OK',null);});
}
function openDept(i){setSec('d',true);if(tab!=='d'){tab='d';document.querySelectorAll('.tabs button').forEach(x=>x.classList.toggle('on',x.dataset.tab==='d'));$('multBox').style.display='';$('tabNote').style.display='none';}
  dSub='dep';renderList();const it=document.querySelector('[data-di="'+i+'"]');if(!it)return;it.scrollIntoView({block:'center'});it.classList.remove('flash');void it.offsetWidth;it.classList.add('flash');sfx('pop');}

$('mNec').innerHTML=erol();
function cineSvg(){const W=(x,y,d,w=26,h=20)=>`<rect class="win" style="--d:${d}s" x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#ffd97a"/>`;
 let wins='';const order=[0,6,3,9,1,7,4,10,2,8,5,11];[0,1].forEach(r=>[0,1,2,3,4,5].forEach(c=>{const k=r*6+c;wins+=W(62+c*46,418+r*40,.55+order.indexOf(k)*.07);}));
 const stars=Array.from({length:40},(_,k)=>`<circle cx="${(k*97)%390}" cy="${(k*53)%330+10}" r="${k%5?0.9:1.6}" fill="#fff" opacity="${.4+(k%3)*.2}"/>`).join('');
 const smk=[0,1,2,3].map(k=>`<circle class="smk" style="--d:${1.4+k*.55}s" cx="${318}" cy="${272}" r="12" fill="#9aa3b5"/>`).join('');
 const pumps=[-110,0,110,220,330].map(x=>`<g transform="translate(${x},588) scale(.42)">${PUMP}</g>`).join('');
 const lamps=[40,150,260,370].map((x,k)=>`<g><rect x="${x-2}" y="600" width="4" height="70" fill="#1b1f2e"/><rect x="${x-10}" y="596" width="20" height="5" rx="2" fill="#1b1f2e"/><g class="lamp" style="--d:${1.9+k*.15}s"><circle cx="${x}" cy="602" r="5" fill="#fff3c4"/><ellipse cx="${x}" cy="672" rx="34" ry="8" fill="#ffd97a" opacity=".25"/><path d="M${x-6} 602 L${x-34} 672 H${x+34} L${x+6} 602z" fill="#ffd97a" opacity=".12"/></g></g>`).join('');
 const spk=Array.from({length:10},(_,k)=>`<circle class="spk" style="--d:${1.5+k*.11}s;--x:${(k%2?1:-1)*(10+k*3)}px;--y:${-18-k*2}px" cx="195" cy="530" r="1.6" fill="#ffd23d"/>`).join('');
 return `<svg class="cs" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
  <linearGradient id="csN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05071a"/><stop offset=".7" stop-color="#141a3e"/></linearGradient>
  <linearGradient id="csD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2a5c"/><stop offset=".45" stop-color="#b8607a"/><stop offset=".68" stop-color="#ffb36b"/></linearGradient>
  <radialGradient id="csG"><stop offset="0" stop-color="#ffb020" stop-opacity=".9"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient>
  <radialGradient id="csV" cx=".5" cy=".55" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>
 <g class="cam"><rect width="390" height="844" fill="url(#csN)"/><rect class="dawn" width="390" height="844" fill="url(#csD)"/><g class="stars">${stars}<circle cx="62" cy="300" r="16" fill="#f4efd9"/><circle cx="69" cy="295" r="14" fill="#10153a"/></g>
  <path d="M0 520 Q80 470 160 500 T320 480 T390 490 V844 H0z" fill="#1a1d33"/>
  ${smk}<rect x="306" y="282" width="26" height="110" fill="#22263a"/><rect x="302" y="282" width="34" height="8" fill="#2c3149"/><rect x="306" y="310" width="26" height="5" fill="#e0342b" opacity=".7"/>
  <rect x="40" y="380" width="310" height="190" fill="#262b40"/><path d="M40 380 l34 -44 v44 l34 -44 v44 l34 -44 v44 l34 -44 v44 l34 -44 v44 l34 -44 v44 l34 -44 v44 l34 -44 v44 l34 -44 v44z" fill="#2f3550"/>
  <path d="M74 336 v44 M108 336 v44 M142 336 v44 M176 336 v44 M210 336 v44 M244 336 v44 M278 336 v44 M312 336 v44" stroke="#4a5277" stroke-width="2"/>
  <ellipse class="glow" style="--d:1.25s" cx="195" cy="530" rx="150" ry="90" fill="url(#csG)"/>
  ${wins}<path d="M160 568 v-46 q0 -34 35 -34 q35 0 35 34 v46z" fill="#14111a"/><path class="fire" d="M167 568 v-42 q0 -28 28 -28 q28 0 28 28 v42z" fill="#ff7a1a"/><path class="fire" d="M180 568 v-30 q0 -16 15 -16 q15 0 15 16 v30z" fill="#ffd23d"/>${spk}
  <g class="neon"><rect x="128" y="352" width="134" height="26" rx="5" fill="#0b0f2a" stroke="#00e0b0" stroke-width="2"/><text x="195" y="371" text-anchor="middle" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="17" fill="#5ff0cf" letter-spacing="2">PUMPZ A.Ş.</text></g>
  <rect x="0" y="570" width="390" height="274" fill="#121526"/><rect x="0" y="606" width="390" height="10" rx="5" fill="#2e2e2e"/><g class="belt">${pumps}</g>
  ${lamps}<rect x="0" y="700" width="390" height="40" fill="#1b1f2e"/><path d="M0 720 H390" stroke="#ffd97a" stroke-width="3" stroke-dasharray="20 18" opacity=".5"/></g>
 <rect width="390" height="844" fill="url(#csV)"/></svg><div class="lbox t"></div><div class="lbox b"></div><div class="cflash"></div>`;}
function cineSound(){if(!S.snd||!AC&&!window.AudioContext&&!window.webkitAudioContext)return;const a=ac();if(!a||a.state!=='running')return;
  tone.att=.4;tone(55,3.2,'sawtooth',.018,0,70);tone.att=.01;
  for(let k=0;k<12;k++)tone(1400+k*40,.03,'square',.012,.55+k*.07);
  noise(1.2,.05,1.2,'lowpass',400,1);for(let k=0;k<6;k++)noise(.06,.05,1.8+k*.22,'bandpass',1200,4);
  setTimeout(()=>{if(!$('splash').classList.contains('out'))SFX.open();},3300);}
$('sicoSvg').innerHTML=PUMP+`<g transform="translate(63 -24)"><g class="imp"><circle r="14" fill="#2f9e5b"/>${[0,1,2,3,4,5].map(k=>`<path d="M0 0 Q7 -5 5 -13" stroke="#7fd6a1" stroke-width="2.6" fill="none" stroke-linecap="round" transform="rotate(${k*60})"/>`).join('')}<circle r="5" fill="#1f6e40"/></g></g>`;{const sc=document.querySelector('.sico');for(let k=0;k<10;k++){const a=k/10*Math.PI*2+.3,d=95+(k%3)*25,e=document.createElement('i');e.className='drop';e.style.setProperty('--dx',Math.cos(a)*d+'px');e.style.setProperty('--dy',Math.sin(a)*d*.8-20+'px');e.style.animationDelay=(.58+k%4*.03)+'s';sc.appendChild(e);}const sn=document.querySelector('.sname');sn.innerHTML='PUMPZ'.split('').map((c,i)=>`<span style="--i:${i}">${c}</span>`).join('');}if(LANG==='tr')$('scene').setAttribute('aria-label','Pompa üretmek için fabrikaya dokun');{const sp=$('splash'),hide=()=>{sp.classList.add('out');setTimeout(()=>{const c=$('cineBox');if(c)c.innerHTML='';},700);};$('cineBox').innerHTML=cineSvg();cineSound();const T0=performance.now();setTimeout(hide,5000);let tp=0;sp.addEventListener('click',()=>{if(tp)return hide();tp=1;if(performance.now()-T0<3300)sfx('open',30);setTimeout(hide,350);});}
$('tap').insertAdjacentHTML('afterbegin',`<svg viewBox="-4 -56 96 58" aria-hidden="true">${PUMP}</svg>`);
function jump(){const g=$('nec');if(!g)return;g.classList.remove('jump');void g.getBBox();g.classList.add('jump');}

/* ---------- Erol speech ---------- */
let bubbleFn=null,bubbleTimer=0;
let bubbleFn2=null,bchoice=false,bchK='';
function closeB(){if(erX==='xs')setExpr('',0);$('bubble').classList.remove('on','ch');bchK='';$('bch').style.display='none';$('bch').innerHTML='';$('bbtn').style.display='';bchoice=false;bubbleFn=null;bubbleFn2=null;}
function sayC(t,opts){$('btxt').textContent=t;$('bbtn').style.display='none';$('bbtn2').style.display='none';const c=$('bch');c.innerHTML='';
  opts.forEach(([l,fn,gh])=>{const b=document.createElement('button');b.textContent=l;if(gh)b.className='ghost';b.addEventListener('click',e=>{e.stopPropagation();closeB();sfx(gh?'tap':'buy');const r=fn&&fn();if(r)floatText(r,60,40);renderList();bSig='';updBoard();save();});c.appendChild(b);});
  c.style.display='';bubbleFn=null;bubbleFn2=null;bubbleTimer=25;bchoice=true;$('bubble').classList.add('on','ch');jump();}
function say(t,b,fn,b2,fn2){$('bubble').classList.remove('ch');bchK='';$('bch').style.display='none';$('bch').innerHTML='';$('bbtn').style.display='';bchoice=false;$('btxt').textContent=t;$('bbtn').textContent=b;bubbleFn=fn;bubbleFn2=fn2||null;$('bbtn2').style.display=b2?'':'none';$('bbtn2').textContent=b2||'';bubbleTimer=fn2?20:fn?14:6;$('bubble').classList.add('on');jump();}
$('bubble').addEventListener('click',e=>e.stopPropagation());
$('bbtn').addEventListener('click',e=>{e.stopPropagation();const fn=bubbleFn;bubbleFn=null;$('bubble').classList.remove('on');
  if(fn){sfx('buy');const r=fn();if(r)floatText(r,60,40);renderList();save();}bubbleFn2=null;});
$('bbtn2').addEventListener('click',e=>{e.stopPropagation();const fn=bubbleFn2;bubbleFn2=null;bubbleFn=null;$('bubble').classList.remove('on');if(fn){const r=fn();if(r)floatText(r,60,40);renderList();save();}});

function floatText(t,xp,yp){const s=document.createElement('span');s.className='float';s.textContent=t;s.style.left=xp+'%';s.style.top=yp+'%';$('scene').appendChild(s);setTimeout(()=>s.remove(),800);}

/* ---------- install, offline, updates ---------- */
const ONGH=/github\.io$/.test(location.hostname);
if(ONGH&&'serviceWorker' in navigator){navigator.serviceWorker.register('sw.js').catch(()=>{});}
function verCheck(){if(!ONGH||!navigator.onLine)return;fetch('index.html?v='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(t=>{const m=t.match(/const VER='([^']+)'/);if(m&&m[1]!==VER)$('updB').classList.add('on');}).catch(()=>{});}
setTimeout(verCheck,6000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)verCheck();});
$('updB').addEventListener('click',()=>{save();location.reload();});

/* ---------- PC: keyboard, tooltip, wheel ---------- */
function goSec(k){if(innerWidth<900){const b=document.querySelector('.bnav button[data-sec="'+k+'"]');if(b&&b.style.display!=='none')b.click();return;}
  if(k==='o'){$('board').scrollIntoView({block:'start'});return;}const tk=k==='m'?(['p','s','a'].includes(tab)?tab:(has('prod')?'p':'a')):k;const b=document.querySelector('.tabs button[data-tab="'+tk+'"]');if(b&&b.style.display!=='none'){b.click();document.querySelector('.tabs').scrollIntoView({block:'start'});}}
document.addEventListener('keydown',e=>{const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;if(e.metaKey||e.ctrlKey||e.altKey)return;
  const mo=$('modal').classList.contains('on'),so=$('story').classList.contains('on');
  if(e.key==='Escape'){if(mo)$('mB').click();else if(so)$('sNext').click();else if($('bubble').classList.contains('on'))closeB();return;}
  if(e.code==='Space'){e.preventDefault();if(e.repeat||mo||so)return;tapAt(30+Math.random()*30,45);return;}
  const k={'1':'o','2':'d','3':'e','4':'i','5':'m'}[e.key];if(k&&!mo&&!so){e.preventDefault();goSec(k);}});
const HOV=matchMedia('(hover:hover) and (pointer:fine)').matches;
if(HOV){const sc=$('scene'),tip=$('tip');
  sc.addEventListener('mousemove',e=>{const bd=e.target.closest&&e.target.closest('[data-dept]');if(!bd||!bd.querySelector('.hitb')){tip.classList.remove('on');return;}const i=+bd.dataset.dept,r=sc.getBoundingClientRect();
    const h='<b>'+DEPTS[i].n+'</b> <span>'+LL('Lv ','Sv ')+S.lv[i]+(i===3&&S.selinU&&S.emp[1]?' · Selin':'')+'</span>';if(tip.dataset.h!==h){tip.innerHTML=h;tip.dataset.h=h;}
    let x=e.clientX-r.left+14,y=e.clientY-r.top+12;if(x+tip.offsetWidth>r.width-6)x=e.clientX-r.left-tip.offsetWidth-10;if(y+tip.offsetHeight>r.height-4)y=e.clientY-r.top-tip.offsetHeight-8;tip.style.left=x+'px';tip.style.top=y+'px';tip.classList.add('on');});
  sc.addEventListener('mouseleave',()=>tip.classList.remove('on'));}
$('scene').addEventListener('wheel',e=>{if(camAll||!camZoomable())return;const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(!d)return;e.preventDefault();cancelAnimationFrame(camAnim);camTo0=null;
  const fw=camW(),w=$('scene').clientWidth||1;camX=Math.max(0,Math.min(fw-camV,camX+d*.6*camV/w));camGo(camX,camV);camHold=performance.now()+6000;},{passive:false});

/* ---------- Selin ---------- */
let selinWait=0,sbT=0,tPass=false,erX='',erT=0;
function setExpr(x,ms){erX=x;const n=$('nec');if(n){n.classList.remove('xh','xs');if(x)n.classList.add(x);}clearTimeout(erT);if(x&&ms)erT=setTimeout(()=>setExpr('',0),ms);}
function selinShow(line,ms){if(!$('sfig').innerHTML)$('sfig').innerHTML=face(EMPS[1].f,46)+'<svg viewBox="0 0 22 28" width="20" height="26" style="margin-left:-8px"><rect x="2" y="3" width="18" height="24" rx="2" fill="#c98d4a"/><rect x="5" y="7" width="12" height="17" fill="#fff"/><rect x="8" y="1" width="6" height="4" rx="1" fill="#777"/><path d="M7 11 h8 M7 15 h8 M7 19 h5" stroke="#9aa3a0" stroke-width="1.2"/></svg>';
  $('sbub').textContent=line||'';$('selin').classList.add('on');clearTimeout(sbT);if(ms)sbT=setTimeout(()=>{$('sbub').textContent='';},ms);}
function selinChat(){S.selinT=0;$('selin').classList.remove('on');$('sbub').textContent='';
  const A=(t)=>()=>{say(t,LL('Got it','Anladım'),null);return null;};
  sayC(LL('Selin: "If the pressure drops a little at night, who wakes up first?"','Selin: "Gece basınç biraz düşerse ilk kim uyanır?"'),[
    [LL('Diesel pump','Dizel pompa'),A(LL('Selin: "We don\'t wake the diesel for a drop. Tonight the jockey is on duty."','Selin: "Dizeli bir damla için uyandırmayız. Bu sefer nöbet jokeyin."'))],
    [LL('Electric main pump','Elektrikli ana pompa'),A(LL('Selin: "The main pump kicks in when the system really needs water. Small pressure drops are the jockey\'s job."','Selin: "Ana pompa, tesisat gerçekten su istediğinde devreye girer. Küçük basınç düşüşlerini jokey karşılar."'))],
    [LL('Jockey pump','Jokey pompa'),A(LL('Selin: "Exactly. The night shift belongs to the jockey."','Selin: "Aynen. Gece nöbeti jokeyin."'))],
    [LL('You tell me','Sen söyle'),A(LL('Selin: "The jockey pump. It covers small pressure drops, so the main pumps can keep sleeping."','Selin: "Jokey pompa. Küçük basınç düşüşlerini o karşılar, ana pompaları uyandırmaya gerek kalmaz."')),true]]);}
function selinMenu(){sayC(LL('Selin: "Something you wanted to ask?"','Selin: "Bir şey mi soracaktın?"'),[[LL('How does this set work?','Bu set nasıl çalışıyor?'),()=>{setTimeout(selinChat,60);return null;}],[LL('Open Test Bench','Test Standı\'nı aç'),()=>{openDept(3);return null;}],[LL('Close','Kapat'),null,true]]);}
$('selin').addEventListener('click',e=>{e.stopPropagation();selinChat();});

/* ---------- horizon references ---------- */
const SKYX={muni:158,hotel:205,hosp:250,dc:352,air:432};let skyRise=null;
function skyB(T){const L=S.sky||[];if(!L.length)return '';const n=T==='night',c=n?'#2c3156':T==='eve'?'#8d7a96':'#9fb3c4',w=n?'#ffd86b':'#dbe6ee';
  const shp={hotel:x=>`<rect x="${x-13}" y="94" width="26" height="58" fill="${c}"/><rect x="${x-9}" y="88" width="18" height="7" fill="${c}"/>${[0,1,2,3,4,5].map(r=>[0,1,2].map(q=>`<rect x="${x-9+q*7}" y="${99+r*8}" width="4" height="4" fill="${w}" opacity="${n?(r+q)%3?.9:.2:.7}"/>`).join('')).join('')}`,
    hosp:x=>`<rect x="${x-16}" y="112" width="32" height="40" fill="${c}"/><rect x="${x-5}" y="100" width="10" height="13" fill="${c}"/><path d="M${x-2} 102 h4 v3 h3 v4 h-3 v3 h-4 v-3 h-3 v-4 h3z" fill="${n?'#ff6b6b':'#e0342b'}"/>${[0,1,2].map(r=>[0,1,2,3].map(q=>`<rect x="${x-13+q*7}" y="${117+r*9}" width="4" height="4" fill="${w}" opacity="${n?.85:.7}"/>`).join('')).join('')}`,
    muni:x=>`<path d="M${x-8} 152 L${x-5} 118 M${x+8} 152 L${x+5} 118 M${x-7} 138 h14" stroke="${c}" stroke-width="2.4" fill="none"/><path d="M${x-12} 118 q0 -16 12 -16 q12 0 12 16z" fill="${c}"/><rect x="${x-12}" y="116" width="24" height="4" fill="${c}"/>`,
    dc:x=>`<rect x="${x-18}" y="130" width="36" height="22" fill="${c}"/>${[-9,9].map(d=>`<path d="M${x+d-6} 130 q3 -10 0 -20 h12 q-3 10 0 20z" fill="${c}"/>`).join('')}${[0,1,2,3].map(q=>`<rect x="${x-14+q*8}" y="137" width="5" height="3" fill="${n?'#7fe0ff':w}" opacity=".8"/>`).join('')}`,
    air:x=>`<rect x="${x-3}" y="104" width="6" height="48" fill="${c}"/><path d="M${x-11} 104 h22 l-4 -10 h-14z" fill="${c}"/><rect x="${x-9}" y="96" width="18" height="5" fill="${w}" opacity="${n?.95:.7}"/><circle cx="${x}" cy="90" r="1.8" fill="${n?'#ff6b6b':c}"/>`};
  return L.filter(k=>shp[k]).map(k=>`<g class="skyb${S.skyIntro===k?' hid':skyRise===k?' rise':''}">${shp[k](SKYX[k])}</g>`).join('');}
function skyIntro(){const k=S.skyIntro;if(!k)return;selinWait=performance.now()+9000;S.skyIntro=0;S.skyShown=1;skyRise=k;drawnStage=-1;drawScene();setTimeout(()=>{skyRise=null;},2500);
  const cx=SKYX[k];camHold=performance.now()+3000;camTo({x:Math.max(0,cx-150),v:Math.min(camV||360,300)},true);
  setTimeout(()=>{camHold=0;camUpdate(true);},3000);
  setTimeout(()=>{if(!$('bubble').classList.contains('on'))say(LL('Mr. Erol: "See that hotel on the horizon? Its fire pumps are ours."','Erol Bey: "Ufuktaki oteli görüyor musun? Yangın pompaları bizden."'),LL('Nice','Güzel'),null);},4200);save();}
function bldFlash(i){const g=document.querySelector('#svg [data-dept="'+i+'"]');if(!g)return;let bb;try{bb=g.getBBox();}catch(e){return;}if(!bb.width)return;
  const fx=document.createElementNS('http://www.w3.org/2000/svg','g');fx.setAttribute('class','upfx');fx.setAttribute('pointer-events','none');
  fx.innerHTML=`<rect x="${bb.x}" y="${bb.y}" width="${bb.width}" height="${bb.height}" rx="3" fill="#fff8c8"/>`+[0,1,2,3,4,5,6].map(k=>{const a=-Math.PI*(.1+.8*k/6);return `<circle cx="${bb.x+bb.width/2}" cy="${bb.y+4}" r="2.4" fill="${k%2?'#ffd23d':'#fff'}" style="--dx:${(Math.cos(a)*22).toFixed(1)}px;--dy:${(Math.sin(a)*18).toFixed(1)}px"/>`;}).join('');
  $('svg').appendChild(fx);setTimeout(()=>fx.remove(),900);}

/* ---------- choice events ---------- */
const SPYJ=[['We caught the spy in the tea room. Three glasses already. A bit too relaxed, if you ask me.','Casusu çay ocağında yakaladık. Üç bardak içmiş. Bence fazla rahat.'],
 ['A spy walked into assembly saying he is the new intern. None of our interns arrive this early.','Bir casus "yeni stajyerim" diyerek montaja girmiş. Bizim stajyerlerin hiçbiri bu kadar erken gelmez.'],
 ['A spy was photographing our pump drawings with the flash on. Bold choice.','Bir casus pompa çizimlerimizi flaşı açık fotoğraflıyormuş. Cesur tercih.']];
function spyEv(){const inc=income();if(inc<5||S.money<300)return false;const stake=Math.round(Math.min(Math.max(100,inc*120),S.money*.4)),p=40+5*(Math.random()*5|0),pay=stake*2.5,j=SPYJ[Math.random()*SPYJ.length|0];
  const who=S.emp[6]?['Metin checked the cameras: ','Metin kameralara baktı: ']:['My instinct says: ','İçimden bir ses diyor ki: '];
  const h=p>=55?['looks like an amateur.','acemiye benziyor.']:p<=45?['this one is a pro, leaves no trace.','bu profesyonel, iz bırakmıyor.']:['could go either way.','yarı yarıya.'];
  let t=LL('Mr. Erol: "'+j[0]+'"\n'+who[0]+h[0]+'\nSet aside '+fmtM(stake)+' · '+p+'% chance · on success you get '+fmtM(pay)+' back in total.','Erol Bey: "'+j[1]+'"\n'+who[1]+h[1]+'\n'+fmtM(stake)+' ayır · %'+p+' şans · başarıda toplam '+fmtM(pay)+' geri alırsın.');
  const o=[[LL('Set a trap','Tuzak kur'),()=>{S.money-=stake;S.trap={stake,p,pay,t:60};toast(LL('Trap set. Mr. Erol will report back.','Tuzak kuruldu. Erol Bey haber verecek.'));return null;}]];
  if(S.emp[7]){const comp=Math.round(Math.max(80,inc*40));t+=LL('\nBegüm: '+fmtM(comp)+' settlement now, but she is in court for 3 min (no lawyer bonus on new offers).','\nBegüm: hemen '+fmtM(comp)+' tazminat, ama 3 dk mahkemede (yeni tekliflerde avukat primi yok).');
    o.push([LL('Begüm, handle it','Begüm halletsin'),()=>{gain(comp);S.lawT=180;bSig='';return '+'+fmtM(comp);}]);}
  o.push([LL('Pass','Pas'),null,true]);sfx('bad',30);sayC(t,o);setExpr('xs',0);return true;}
function resolveTrap(off){const tr=S.trap;S.trap=null;if(!tr)return;const win=Math.random()*100<tr.p;if(win)gain(tr.pay);
  const m=win?LL('Mr. Erol: "Spy caught! His only complaint in the statement: the tea was weak. I will talk to the tea room." +'+fmtM(tr.pay),'Erol Bey: "Casus yakalandı! İfadesinde tek şikâyeti çayın demsiz olmasıymış. Ocakçıyla görüşeceğim." +'+fmtM(tr.pay))
    :LL('Mr. Erol: "The spy noticed the trap and slipped away. He took a glass of tea on the way out." −'+fmtM(tr.stake),'Erol Bey: "Casus tuzağı fark edip sıvıştı. Çıkarken bir bardak da çay aldı." −'+fmtM(tr.stake));
  if(off)retAdd(m);else{say(m,LL('OK','Tamam'),null);sfx(win?'win':'down');}}
function rizaMaint(o){const r=rate();if(r<=.001)return;const rem=o.need-o.done,pt=rem/r,de=x=>o.kind==='hotel'?Math.max(x,o.wait||0)+testDur():x,e1=de(pt),e2=de(pt*.75),cost=(o.paid||0)*.1;
  if(e1-e2<3||S.money<cost)return;
  sayC(LL('Rıza: "There is a faint cavitation sound on the assembly line, boss. A quick service and the line opens up."\nPay '+fmtM(cost)+' · estimated delivery '+mmss(e1)+' → '+mmss(e2),'Rıza: "Montaj hattında hafif kavitasyon sesi var usta. Kısa bir bakım yaparsak bant açılır."\n'+fmtM(cost)+' öde · tahmini teslimat '+mmss(e1)+' → '+mmss(e2)),
    (bchK='m',0)||[[LL('Service it','Bakım yap'),()=>{if(S.order!==o||S.money<cost)return null;S.money-=cost;o.done+=(o.need-o.done)*.25;sfx('build');return LL('Serviced','Bakım yapıldı');}],[LL('Pass','Pas'),null,true]]);}
let cof=null,rzT=0;
function rizaShow(line,ms){const z=$('riza');if(!$('rfig').innerHTML)$('rfig').innerHTML=face(EMPS[0].f,46)+'<svg viewBox="0 0 60 16" width="58" height="16" style="margin-top:-4px"><rect x="2" y="9" width="56" height="4" rx="2" fill="#9aa3a0"/><path d="M12 9 h9 v-6 h-9z M27 9 h9 v-6 h-9z M42 9 h9 v-6 h-9z" fill="#fff" stroke="#7b4a2b" stroke-width="1"/></svg>';
  $('rbub').textContent=line||'';z.classList.add('on');clearTimeout(rzT);if(ms)rzT=setTimeout(()=>{z.classList.remove('on');$('rbub').textContent='';},ms);}
function coffeeStart(fromCup){if(cof||!S.emp[0])return false;cof={n:0,t:20};rizaShow(LL('Coffee break, boss! I will help with a few.','Kahve molası usta! Birkaç tanesine ben de el atayım.'));if(!fromCup)sfx('pop');return true;}
function cofTap(xp,yp){cof.n++;cof.t=Math.max(cof.t,8);produce(tapPow(),true);setTimeout(()=>floatText('+Rıza',Math.min(80,xp+8),yp+6),120);const z=$('riza');z.classList.remove('bob');void z.offsetWidth;z.classList.add('bob');
  if(cof.n>=3){cof=null;rizaShow(LL('Boss, the coffee is getting cold.','Usta, kahve soğuyor.'),2600);}}
const TTN={hotel:['hotel','otel'],muni:['water network','su şebekesi'],hosp:['hospital','hastane'],dc:['data center','veri merkezi'],air:['airport','havalimanı']};
const RUMJ=[['Word on the street: a {t} tender is opening around {c}. It will be on the board soon.','Kulağıma geldi: {c} tarafında bir {t} ihalesi açılacakmış. Yakında panoda olur.'],
 ['Someone whispered it at golf: there is a {t} job around {c}. I pretended not to hear, of course.','Golfte biri fısıldadı: {c} tarafında bir {t} işi varmış. Ben duymamış gibi yaptım tabii.'],
 ['They are talking about it in the tea room: a {t} tender is coming from around {c}. Reliable source, the tea guy said so.','Çay ocağında konuşuluyor: {c} tarafından bir {t} ihalesi geliyormuş. Kaynak sağlam, çaycı söyledi.']];
let prevNT=0;
function rumorTick(){const nt=S.nextTender,cross=prevNT>=240&&nt<240;prevNT=nt;if(!cross||S.rumor||!S.tenderShown||stageIdx()<1||Math.random()<.5)return;
  if(S.offers.some(o=>o.kind==='hotel')||(S.order&&S.order.kind==='hotel')||document.hidden||$('bubble').classList.contains('on')||$('modal').classList.contains('on')||S.skyIntro)return;
  const st=stageIdx(),ks=Object.keys(TT).filter(x=>ttOk(x,st)&&x!==S.lastTT),tt=ks[Math.random()*ks.length|0]||'hotel',m=S.map||[],fr=CITY.map((_,i)=>i).filter(i=>!m.includes(i)),pool=fr.length?fr:CITY.map((_,i)=>i),city=pool[Math.random()*pool.length|0];
  const ji=Math.random()*RUMJ.length|0;S.rumor={tt,city,j:ji};mapSig='';rumSig='';
  say(LL('Mr. Erol: "'+rumTxt(S.rumor,0)+'"','Erol Bey: "'+rumTxt(S.rumor,1)+'"'),LL('Noted','Not aldım'),null);save();}
function rumTxt(r,l){const j=RUMJ[r.j||0]||RUMJ[0];return j[l].split('{t}').join(TTN[r.tt]?TTN[r.tt][l]:'').split('{c}').join(cityN(r.city));}
let rumSig='';
function rumUI(){const b=$('rumBox'),r=S.rumor;if(!r||!TT[r.tt]){b.style.display='none';rumSig='';return;}b.style.display='';const sig=[r.tt,r.city,r.j,LANG].join('|');if(sig===rumSig)return;rumSig=sig;const l=LANG==='tr'?1:0;
  b.innerHTML=`<div class="bh"><b>👂 ${LL('Tea room gossip','Çay ocağı dedikodusu')}</b><span class="sm">${TT[r.tt].ic} 📍 ${cityN(r.city)}</span></div><p class="note rq" style="text-align:left">${LL('Mr. Erol','Erol Bey')}: "${rumTxt(r,l)}"</p><p class="note" style="text-align:left">${LL('It will show up on the board on its own. Nothing to do, just a heads-up.','Kendiliğinden panoya düşecek. Yapman gereken bir şey yok, sadece haberin olsun.')}</p>`;}
function evTick(dt){rumorTick();
  {const o=S.order;if(o&&o.kind==='hotel'&&o.stage==='test'){const n=document.getElementById('tbN');if(n)n.setAttribute('transform','rotate('+(-130+190*Math.min(1,1-o.test/(o.td||1))).toFixed(1)+')');}}
  if(!document.hidden){if(S.spyT==null)S.spyT=1200+Math.random()*600;if(S.life>20000)S.spyT-=dt;
    if(S.spyT<=0&&!$('bubble').classList.contains('on')){S.spyT=spyEv()?1200+Math.random()*600:60;}}
  if(S.trap){S.trap.t-=dt;if(S.trap.t<=0&&!$('bubble').classList.contains('on'))resolveTrap(false);}
  if(S.lawT>0){S.lawT-=dt;if(S.lawT<=0){S.lawT=0;bSig='';toast(LL('Begüm is back from court.','Begüm mahkemeden döndü.'));}}
  if(cof){cof.t-=dt;if(cof.t<=0){cof=null;$('riza').classList.remove('on');$('rbub').textContent='';}}
  if(S.cup){S.cupT=(S.cupT||180)-dt;if(S.cupT<=0){S.cup=0;rizaShow(LL("I drank it so it wouldn't get cold, boss.",'Soğumasın diye ben içtim usta.'),3000);}
    else if(!S.cupSeen&&!$('bubble').classList.contains('on')&&!$('modal').classList.contains('on')){S.cupSeen=1;say(LL("Mr. Erol: \"Rıza left you a coffee. He didn't leave me one. I'm making a note.\"",'Erol Bey: "Rıza sana kahve bırakmış. Bana bırakmamış. Not ediyorum."'),LL('OK','Tamam'),null);}}
  if(!S.selinU&&S.emp[1]&&(S.sky||[]).includes('hotel')&&!S.skyIntro&&performance.now()>selinWait&&!document.hidden&&!$('bubble').classList.contains('on')&&!$('modal').classList.contains('on')&&!cof){S.selinU=1;S.selinT=300;selinShow(LL('We delivered the set. If the pressure drops a little at night, do you know who wakes up first?','Seti teslim ettik. Gece basınç biraz düşerse ilk kimin uyanacağını biliyor musun?'),12000);save();}
  if(S.selinT>0&&!document.hidden){S.selinT-=dt;if(S.selinT<=0)$('selin').classList.remove('on');}
  $('cup').classList.toggle('on',!!S.cup&&!cof);}
$('cup').addEventListener('click',e=>{e.stopPropagation();if(!S.cup)return;S.cup=0;coffeeStart(true);save();});

/* ---------- tapping ---------- */
function tapAt(xp,yp){if(cof)cofTap(xp,yp);S.taps++;sfx('tap',8);const bp=$('bigp');if(bp){bp.classList.remove('pulse');void bp.getBBox();bp.classList.add('pulse');}const p=tapPow(),ob=ordBusy();produce(p,true);floatText(ob?'+'+fmt(p)+' work':'+'+fmtM(p*price()),xp,yp);updateUI();}
$('scene').addEventListener('click',e=>{if(panned)return;const bd=e.target.closest&&e.target.closest('[data-dept]');if(bd&&bd.querySelector('.hitb')){if(+bd.dataset.dept===3&&S.selinU&&S.emp[1]&&!$('bubble').classList.contains('on')){selinMenu();return;}openDept(+bd.dataset.dept);return;}const r=$('scene').getBoundingClientRect();tapAt((e.clientX-r.left)/r.width*100-6,(e.clientY-r.top)/r.height*100-10);});
$('tap').addEventListener('click',()=>tapAt(30+Math.random()*30,45));
/* ---------- bottom nav + next job ---------- */
let sec='d';
function setSec(k,quiet){sec=k;if(S.newDot&&S.newDot[k])S.newDot[k]=0;document.body.dataset.sec=k;document.querySelectorAll('.bnav button').forEach(b=>b.classList.toggle('on',b.dataset.sec===k));
  if(quiet)return;
  const clickTab=t=>{const b=document.querySelector('.tabs button[data-tab="'+t+'"]');if(b&&tab!==t)b.click();};
  if(k==='d'||k==='e'||k==='i')clickTab(k);else if(k==='m'&&!['p','s','a'].includes(tab))clickTab(has('prod')?'p':'a');
  navUI();}
document.querySelectorAll('.bnav button').forEach(b=>b.addEventListener('click',()=>{sfx('pop');const c=document.querySelector('.colB'),y=c.getBoundingClientRect().top+scrollY-8;setSec(b.dataset.sec);if(innerWidth<900&&scrollY>y)scrollTo(0,y);}));
const mmss=x=>{x=Math.max(0,Math.ceil(x));return Math.floor(x/60)+':'+String(x%60).padStart(2,'0');};
const testReady=()=>{const o=S.order;return o&&o.kind==='hotel'&&o.done>=o.need&&o.wait<=0&&o.stage!=='test';};
function bestDept(){let b=null,nw=null;for(let i=0;i<DEPTS.length;i++){if(i>0&&S.lv[i-1]===0&&S.lv[i]===0)continue;const c=cost(i,1),x={i,c,open:S.lv[i]===0};if(x.open)nw=x;if(!b||c<b.c)b=x;}return nw&&S.money>=nw.c?nw:b;}
function navUI(){const dot={o:(S.offers.length&&!S.order)||testReady()||$('fair').classList.contains('on'),d:!!(()=>{const b=bestDept();return b&&S.money>=b.c;})()};Object.keys(S.newDot||{}).forEach(k=>{if(S.newDot[k])dot[k]=true;});
  document.querySelectorAll('.bnav button').forEach(b=>{const k=b.dataset.sec;b.classList.toggle('dot',!!dot[k]&&sec!==k);if(k==='e')b.style.display=has('staff')?'':'none';if(k==='i')b.style.display=has('ipo')?'':'none';});}
let mapSig='';
function mapUI(){const box=$('mapBox');if(!S.tenderShown){box.style.display='none';return;}box.style.display='';const m=S.map||[],o=S.order,act=new Set([...(o&&o.city!=null?[o.city]:[]),...S.offers.filter(f=>f.city!=null).map(f=>f.city)]);
  const rc=S.rumor?S.rumor.city:-1;const sig=[m.join(','),[...act].join(','),S.mapTot||0,S.cn||0,rc,JSON.stringify(S.dl||{})].join('|');if(sig===mapSig)return;mapSig=sig;const tot=m.length+(S.mapTot||0),land=PAL[(S.cn||0)%3].land;
  $('mapT').textContent=LL('Tender map · ','İhale haritası · ')+ctryN(S.cn||0);$('mapSum').textContent=m.length+' / 8 · +'+(LANG==='tr'?'%'+5*tot:5*tot+'%');
  $('mapNote').textContent=m.length>=8?LL('Every region won! A new country is waiting.','Tüm bölgeler kazanıldı! Yeni bir ülke seni bekliyor.'):LL('Win a tender in each region: +5% production forever.','Her bölgede bir ihale kazan: kalıcı +%5 üretim.');
  $('mapSvg').innerHTML=`<rect width="340" height="200" fill="#bfe3f2"/><path d="M14 104 C18 60 60 30 110 30 C150 22 190 34 230 30 C280 26 322 50 318 92 C316 130 290 150 262 160 C230 176 180 172 150 178 C110 186 60 186 40 166 C20 150 12 130 14 104Z" fill="${land}" stroke="#fff" stroke-width="3"/><ellipse cx="286" cy="178" rx="24" ry="12" fill="${land}" stroke="#fff" stroke-width="3"/>
   <path d="M60 112 Q100 90 130 52 M130 52 Q170 70 200 86 M200 86 Q230 70 258 56 M200 86 Q170 110 146 124 M146 124 Q190 136 236 140 M146 124 Q110 150 92 160" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="4 4" opacity=".8"/>`+
   CITY.map((c,i)=>{const w=m.includes(i),a=act.has(i);return `<g transform="translate(${c[2]} ${c[3]})">${i===rc&&!w&&!a?`<circle r="7" fill="#ffd23d" stroke="#fff" stroke-width="2"/><text y="3.5" text-anchor="middle" font-size="10" font-weight="800" fill="#3a2a20">?</text>`:w?`<circle r="8" fill="#2f9e5b" stroke="#fff" stroke-width="2"/><path d="M-3 0 l2 3 l5 -6" stroke="#fff" stroke-width="2" fill="none"/>`:a?`<circle class="pl" r="7" fill="#e0342b" stroke="#fff" stroke-width="2"/>`:`<circle r="5" fill="#fff" stroke="#8a7a6a" stroke-width="2"/>`}<text y="${i===7?20:18}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="10" fill="#3a2a20" stroke="#ffffffcc" stroke-width="3" paint-order="stroke">${cityN(i)}</text></g>`;}).join('')+dlPins();}
let abArm=false;const abEl=()=>stageIdx()>=4&&(S.map||[]).length>=4,abOK=()=>abEl()&&!S.order;
function abroadUI(){const ok=abEl();$('abroad').style.display=ok?'':'none';if(!ok)return;$('abB').disabled=!!S.order;const nx=ctryN((S.cn||0)+1);
  $('abT').textContent=LL('New country: ','Yeni ülke: ')+nx;
  $('abP').textContent=LL('Open a factory abroad. Departments, products and cash start over. Badges, staff, costumes, decorations, stocks and won regions come with you. Production ×3 forever.','Yurt dışında fabrika aç. Bölümler, ürünler ve para sıfırdan başlar. Rozetler, ekip, kostümler, süsler, hisseler ve kazanılan bölgeler seninle gelir. Üretim kalıcı ×3.');
  $('abB').textContent=S.order?LL('Finish the current order first','Önce mevcut siparişi bitir'):abArm?LL('Sure? Tap again to move','Emin misin? Taşınmak için tekrar dokun'):LL('Open a factory in ','Şu ülkede fabrika aç: ')+nx;}
$('abB').addEventListener('click',()=>{if(!abOK())return;if(!abArm){gApprove(LL('New factory: ','Yeni fabrika: ')+ctryN((S.cn||0)+1),LL('A new country? Approved, if Erol can find his passport.','Yeni bir ülke mi? Erol pasaportunu bulursa onaylıyorum.'),()=>{abArm=true;$('abB').click();});return;}abArm=false;
  const K=['ach','out','deco','inv','story','un','snd','mus','amb','dy','guideDone','emp','hold','basis','px','hist','own','ipo','sent','trades','refs','q','mu','fairs','oseen','earned','taps','nt','done','tdone','mc','ref2','surv','lastTT','skyShown','selinU','mkL','cnMax','acqB','tWon','tLost','gqN','gvN','gq1','rd','trn','sup','offSeen','alb','letTT','letN','gpN','catN','qzOk','qzA','cert','certCur','chDone','mega','megaCur','evSeen','seaSeen','fswD','leg','outK','stoK','mgrK','nyS','nyG','boss','hoDone','colN','colR','colP','colGold','wk','wkN','wdeco','fdeals','negUp','hq','hqG','hqDel','hqEarn','hqRef','intro','optCat','optGp','pileTip','ep','bkLast','eq'];
  const n=fresh();K.forEach(k=>{if(S[k]!==undefined)n[k]=S[k];});let chWon=null;if(S.ch&&!(S.chDone||[]).includes(S.ch)){n.chDone=(S.chDone||[]).concat(S.ch);chWon=S.ch;}n.ch=S.chNext||null;n.chNext=null;n.cn=(S.cn||0)+1;n.mapTot=(S.mapTot||0)+(S.map||[]).length;n.map=[];n.tenderShown=1;n.nextTender=120;n.money=1000;n.mor=S.mor||80;wkCarry(n);
  S=n;albMs('ab'+S.cn);if(chWon){albMs('ch_'+chWon);setTimeout(()=>modal(LL('Challenge complete!','Meydan okuma tamam!'),LL(CHL[chWon].n[0],CHL[chWon].n[1])+' · '+LL(CHL[chWon].r[0],CHL[chWon].r[1]),LL('Hooray','Yaşasın')),1200);}chSig='';dlSig='';fillBoard();bSig='';mapSig='';applyUnl();renderTasks();morUI();drawnStage=-1;lastStage=0;lastOpen='';drawScene();renderList();updateUI();save();sfx('fanfare');abroadUI();
  modal(LL('Welcome to '+ctryN(S.cn)+'!',ctryN(S.cn)+"'a hoş geldin!"),LL('Production ×'+3**S.cn+' forever. Your badges, team and stocks came along.','Üretim kalıcı ×'+3**S.cn+'. Rozetlerin, ekibin ve hisselerin de seninle geldi.')+' '+LL('Mr. Erol: "New country, same genius. Metin, does the Wi-Fi work here?"','Erol Bey: "Yeni ülke, aynı deha. Metin, burada Wi-Fi çekiyor mu?"'),'Hooray');});
let nxGo=null,nxSig='';
function nextProd(){const i=PRODUCTS.findIndex((p,k)=>!S.prod[k]);return i>0&&S.prod[i-1]?i:-1;}
function bestOffer(){const r=rate(),inc=income()*divMul();let best=null,small=0,hard=0,cash=null;
  S.offers.forEach(f=>{if(f.kind==='hotel'){const c=tPlan(f,'B').cost;if(S.money<c&&(!cash||c<cash.c))cash={f,c};return;}if(!S.prod[f.p])return;const est=r>0?f.need/r:Infinity;if(est>f.d){hard++;return;}if((f.cost||0)>S.money)return;const pr=f.rev-(f.cost||0),lost=inc*est;if(pr<=lost*1.1){small++;return;}const v=(pr-lost)/Math.max(1,est);if(!best||v>best.v)best={f,v,pr,est};});
  return {best,small,hard,cash};}
function ordHelp(o,est){const N=(a,b)=>'<b>'+LL('Order:','Sipariş:')+'</b>'+LL(a,b),w=o.need-o.done,r0=rate();
  if(o.t<0)return [N(' late, '+Math.round(latePen(o)*100)+'% off the pay. Finish it, the penalty stops growing.',' gecikti, ödemeden −%'+Math.round(latePen(o)*100)+'. Bitince ceza artmayı durdurur.'),'o',false];
  const rz=typeof SKILLS!=='undefined'&&SKILLS.find(x=>x.k==='r');if(rz&&skCan(rz))return [N(' won\'t make it. Call Rıza: Boost ×3',' yetişmiyor. Rıza\'yı çağır: Hızlandır ×3'),'sk',true];
  let best=null;DEPTS.forEach((_,i)=>{if(S.lv[i]<1)return;const n=maxN(i);if(n<1)return;S.lv[i]+=n;const r=rate();S.lv[i]-=n;const e=r>0?w/r:Infinity;if(!best||e<best.e)best={i,n,e,c:cost(i,n)};});
  if(best&&best.e<=o.t)return [N(' won\'t make it. '+DEPTS[best.i].n+' +'+best.n+' fixes it · '+fmtM(best.c),' yetişmiyor. '+dName(best.i)+' +'+best.n+' yetiştirir · '+fmtM(best.c)),'m'+best.i,true];
  const late=Math.max(1,Math.ceil(est-o.t));return [N(' about '+late+' s late (−5% per 10 s). Nothing to buy will save it, let it finish.',' ~'+late+' sn gecikecek (her 10 sn −%5). Yetiştirecek bir alım yok, bitmesini bekle.'),'o',false];}
function nxtUI(){const o=S.order;let h,go=null,hot=false,pr=0;const N=(a,b)=>'<b>'+LL('Next:','Sıradaki:')+'</b>'+LL(a,b);
  const open=DEPTS.map((_,i)=>i).filter(i=>S.lv[i]>0),cheap=Math.min(...open.map(i=>cost(i,1)),Infinity),P=stTot(),bd=bestDept(),t=S.epL&&S.epL[S.epI];
  let est=Infinity,ok=true;if(o){const r=rate();est=r>.001?(o.need-o.done)/r:Infinity;ok=o.t>=0&&est<=o.t;pr=o.done/o.need;}
  const hireI=DEPTS.map((_,i)=>i).filter(i=>S.lv[i]>0&&!stAuto(i)&&S.money>=acCost(i)&&(stPile()[i]>0||S.lv[i]>=10)).sort((a,b)=>acCost(a)-acCost(b))[0];
  let gt=null;if(t&&epOn()){if((t.k==='lv'||t.k==='open')&&S.lv[t.i]<t.v&&S.money>=cost(t.i,1))gt=['d'+t.i,EPT[t.k].tx(t)];else if(t.k==='hire'&&!S.emp[t.e]&&S.money>=empCost(t.e))gt=['d'+ST_EMP.indexOf(t.e),EPT.hire.tx(t)];}
  if(S.lv[0]<1){h=N(' Open the Foundry',' Döküm istasyonunu aç');go='d0';hot=true;}
  else if(testReady()){h=N(' Selin is waiting to run the test',' Selin kabul testini bekliyor');go='o';hot=true;}
  else if(o&&o.kind==='hotel'&&o.stage==='test'){h=LL('Acceptance test','Kabul testi')+' · '+mmss(o.test);go='o';pr=1-o.test/(o.td||1);}
  else if(o&&o.kind==='hotel'&&o.done>=o.need&&o.wait>0){h=(isH(o)?LL('Waiting for the diesel engine','Dizel motor bekleniyor'):LL('Waiting for '+TTX(o.tt).extW,cap(TTX(o.tt).extW)+' bekleniyor'))+' · '+mmss(o.wait);go='o';}
  else if(P>=1&&(P>=S.money*.25||S.money<cheap&&S.money+P>=cheap)){h=N(' Collect the money · '+fmtM(P),' Parayı topla · '+fmtM(P));go='pile';hot=true;}
  else if(nextProd()>0&&S.money>=PRODUCTS[nextProd()].c){const k=nextProd(),pn=LANG==='tr'?(TRD[PRODUCTS[k].n]||PRODUCTS[k].n):PRODUCTS[k].n;h=N(' New product: '+pn+' · sale price ×'+PRODUCTS[k].m,' Yeni ürün: '+pn+' · satış fiyatı ×'+String(PRODUCTS[k].m).replace('.',','));go='prod';hot=true;}
  else if(!o&&S.offers.length&&(()=>{const B=bestOffer();if(B.best){const c=B.best.f.c,ct=LANG==='tr'?(TRD[c]||c):c;h=N(' Pick an order: '+ct+' · profit '+fmtM(B.best.pr),' Bir sipariş seç: '+ct+' · kâr '+fmtM(B.best.pr));return true;}if(B.cash&&S.done>=1){h=N(' Save up for the tender materials: '+fmtM(B.cash.c),' İhale malzemesi için para biriktir: '+fmtM(B.cash.c));go='o';hot=false;return 'c';}return false;})()){go='o';hot=!(h.includes('İhale')||h.includes('tender'));}
  else if(o&&!ok&&o.kind!=='hotel'||o&&!ok&&o.kind==='hotel'&&o.done<o.need){const r=ordHelp(o,est);h=r[0];go=r[1];hot=r[2];}
  else if(gt){h=N(' ',' ')+gt[1]+LL(" (Ms. Gülgün's target)"," (Gülgün Hanım'ın hedefi)");go=gt[0];hot=true;}
  else if(hireI!==undefined){const i=hireI;h=N(' Auto-collector for '+DEPTS[i].n+' · '+fmtM(acCost(i)),' '+dName(i)+' için otomatik toplayıcı · '+fmtM(acCost(i)));go='d'+i;hot=true;}
  else if(abEl()&&cheap>Math.max(S.money*3,income()*600)){h=o?N(' Factory has peaked. Finish this order, then open a new country (×3 production)',' Fabrika zirvede. Bu siparişi bitir, sonra yeni ülkeye geç (üretim ×3)'):N(' Factory has peaked. Open a new country: production ×3',' Fabrika zirvede. Yeni ülkeye geç: üretim ×3');go='ab';hot=!o;}
  else if(bd&&S.money>=bd.c){h=N(' '+(bd.open?'Open ':'Upgrade ')+DEPTS[bd.i].n+' · '+fmtM(bd.c),' '+dName(bd.i)+(bd.open?' istasyonunu aç · ':' yükselt · ')+fmtM(bd.c));go='d'+bd.i;hot=true;}
  else if(o){h=LL('Order: finish ','Sipariş: bitiş ')+(isFinite(est)?'~'+mmss(est):'—')+LL(' · due ',' · termin ')+mmss(o.t)+' ✓';go='o';}
  else if(bd){h=LL('Saving for ','Biriktiriyorsun: ')+dName(bd.i)+' · '+fmtM(bd.c);go='d'+bd.i;pr=S.money/bd.c;}
  else{h=LL('Tap the Foundry to build pumps','Döküm\'e dokun, pompa üret');go='d0';}
  nxGo=go;const sig=h+hot;if(sig!==nxSig){nxSig=sig;$('nxT').innerHTML=h;$('nxt').classList.toggle('hot',hot);}$('nxP').style.width=(Math.max(0,Math.min(1,pr))*100).toFixed(1)+'%';htopUI();}
$('nxt').addEventListener('click',e=>{e.stopPropagation();const g=nxGo;if(!g)return;sfx('pop');stGo(g);});
setSec('d',true);
{const sc=$('scene');
sc.addEventListener('pointerdown',e=>{if(camAll||!camZoomable()||e.target.closest('button,.bubble'))return;pan={x:e.clientX,y:e.clientY,cx:camX,on:false};});
sc.addEventListener('pointermove',e=>{if(!pan)return;const dx=e.clientX-pan.x;if(!pan.on){if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(e.clientY-pan.y)){pan.on=true;cancelAnimationFrame(camAnim);camTo0=null;pan.cx=camX;pan.x=e.clientX;}else return;}
  const r=sc.getBoundingClientRect(),fw=camW();camX=Math.max(0,Math.min(fw-camV,pan.cx-(e.clientX-pan.x)*camV/r.width));camGo(camX,camV);camHold=performance.now()+6000;});
const pend=()=>{if(pan&&pan.on){panned=true;setTimeout(()=>panned=false,60);camHold=performance.now()+6000;}pan=null;};
sc.addEventListener('pointerup',pend);sc.addEventListener('pointercancel',pend);sc.addEventListener('pointerleave',pend);
$('camB').addEventListener('click',e=>{e.stopPropagation();camAll=!camAll;try{localStorage.setItem('pompaCam',camAll?'all':'zoom');}catch(_){}camHold=0;camFocusX=null;sfx('pop');camUpdate(true);});
setInterval(()=>camUpdate(true),700);}

/* ---------- lists ---------- */
let tab='d',mult=1;
document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',()=>{tab=b.dataset.tab;document.querySelectorAll('.tabs button').forEach(x=>x.classList.toggle('on',x===b));$('multBox').style.display=tab==='d'?'':'none';const tn={i:'Prices move every few seconds. Watch the news band.',p:'Each new product raises your sale price and goes on display.',a:'Each badge adds a permanent +5% to all production. Earned: '+S.ach.length+' / '+ACH.length}[tab];$('tabNote').style.display=tn?'':'none';$('tabNote').textContent=tn||'';renderList();}));
document.querySelectorAll('.mult button').forEach(b=>b.addEventListener('click',()=>{mult=b.dataset.m==='max'?'max':+b.dataset.m;document.querySelectorAll('.mult button').forEach(x=>x.classList.toggle('on',x===b));renderList();}));

function matReserve(){if(S.order)return 0;let r=0;(S.offers||[]).forEach(f=>{let c=0;if(f.kind==='hotel')c=tPlan(f,'B').cost;else if(S.prod[f.p])c=f.cost||0;if(c<=S.money&&c>r)r=c;});return r;}
function maxN(i){const b=S.money-matReserve();if(b<cost(i,1))return 0;let lo=1,hi=2;while(hi<5000&&cost(i,hi)<=b)hi*=2;while(hi-lo>1){const m=(lo+hi)>>1;if(cost(i,m)<=b)lo=m;else hi=m;}return lo;}
function nOf(i){return mult==='max'?Math.max(1,maxN(i)):mult;}
function buyLab(i){if(mult!=='max')return fmtM(cost(i,mult));const n=maxN(i);return n<1?fmtM(cost(i,1)):'×'+n+' · '+fmtM(cost(i,n));}
function resUI(){const e=$('resN');if(!e)return;const on=mult==='max'&&tab==='d'&&dSub==='dep';e.style.display=on?'':'none';if(!on)return;const r=matReserve(),t=r>0?LL('Max keeps '+fmtM(r)+' aside for order materials','En fazla: sipariş malzemesi için '+fmtM(r)+' ayrıldı'):LL('Max spends what you have, nothing is needed for orders right now','En fazla: şu an siparişe para gerekmiyor, hepsi kullanılır');if(e.textContent!==t)e.textContent=t;}
function renderList(){document.body.classList.toggle('tabI',tab==='i');{const sb=$('subBar');if(sb){const h=tab==='d'?subBar('d'):tab==='e'?subBar('e'):tab==='i'?subBar('i'):'';if(sb.innerHTML!==h)sb.innerHTML=h;}}
  if(tab==='d'){const bi=balInfo();$('list').innerHTML=(dSub!=='dep'?(dSub==='camp'?campHtml():dSub==='hq'?hqHtml():rdHtml()+certHtml()):stHtml());if(0)(DEPTS.map((d,i)=>{const l=S.lv[i],nm=nextMile(l),prev=[0,25,50,100,200,300].filter(x=>x<=l).pop();
    const lock=i>0&&S.lv[i-1]===0&&l===0;
    return `<div class="item${lock?' locked':''}" data-di="${i}"><div class="badge" style="background:${d.col}">${l}</div>
    <div><h3>${d.n}${bi.w===i?' <span class="tag r">'+LL('Bottleneck','Darboğaz')+'</span>':''}</h3><p>${S.brk&&S.brk.i===i?'<span class="brk">Broken</span> · ':''}${ordBusy()&&!lock?(()=>{const w=S.order.need-S.order.done,r1=rate();const nn=nOf(i);S.lv[i]+=nn;const r2=rate();S.lv[i]-=nn;return '<span class="pv">'+'Finish: '+(r1>.001?secs(w/r1):'—')+' → '+secs(w/r2)+'</span><br>';})():''}${l?fmt(deptRate(i)*effMul('prod')*achMul())+' work/s':d.d}${nm&&l?` · ×2 at level ${nm}`:''}</p>${nm?`<div class="mini"><i style="width:${(l-prev)/(nm-prev)*100}%"></i></div>`:''}</div>
    <button data-buy="${i}" ${lock?'data-lock="1"':''}>${lock?'Locked':buyLab(i)}</button></div>`;}).join(''));$('multBox').style.display=dSub==='dep'?'':'none';}
  else if(tab==='p'){$('list').innerHTML=PRODUCTS.map((p,i)=>{const lock=i>0&&!S.prod[i-1];return `<div class="item${lock?' locked':''}"><div class="pico"><svg viewBox="-6 -94 104 96">${p.g()}</svg></div><div><h3>${p.n}</h3><p>${p.d}</p></div>
    ${S.prod[i]?'<div class="hired">In production</div>':`<button data-prod="${i}" ${lock?'data-lock="1"':''}>${lock?'Locked':fmtM(p.c)}</button>`}</div>`}).join('');}
  else if(tab==='i'){renderMarket();return;}
  else if(tab==='s'){const slot=(k,label)=>`<div class="slot"><h4>${label}</h4><div class="chips">${OUT[k].map(o=>{const ok=o[2]();return `<button class="chip${S.out[k]===o[0]?' on':''}" data-out="${k}:${o[0]}" ${ok?'':'disabled'}>${o[1]}${ok?'':'<small>'+o[3]+'</small>'}</button>`}).join('')}</div></div>`;
    $('list').innerHTML=`<div class="ipo ward"><h3>Mr. Erol's wardrobe</h3><div class="wgrid"><svg viewBox="-50 -158 100 163" class="prev">${erol()}</svg><div>${slot('hat','Hat')}${slot('glasses','Glasses')}${slot('suit','Suit')}</div></div></div>
    <h3 class="sec">Factory yard <small>each item +3% production</small></h3>`+DECO.map((d,i)=>`<div class="item"><div class="badge" style="background:${hasD(i)?'#2f9e5b':'var(--line)'};color:${hasD(i)?'#fff':'var(--mute)'}">${hasD(i)?'✓':i+1}</div><div><h3>${d.n}</h3><p>${hasD(i)?'In the yard':'Decorates the factory scene'}</p></div>${hasD(i)?'<div class="hired">Placed</div>':`<button data-deco="${i}">${fmtM(d.c)}</button>`}</div>`).join('');}
  else if(tab==='a'&&aSub==='col'){$('list').innerHTML=aBar()+colHtml();}
  else if(tab==='a'){$('list').innerHTML=aBar()+albHtml()+(S.story.length?`<div class="ipo"><h3 style="margin:0;font-size:17px">Story so far</h3><p>Replay any chapter you've unlocked.</p><div class="stories">${S.story.slice().sort((a,b)=>a-b).map(i=>`<button class="chip" data-story="${i}">${i+1}. ${STORY[i].t}</button>`).join('')}</div></div>`:'')+ACH.map((a,i)=>{const g=S.ach.includes(i);return `<div class="item ach${g?' got':''}"><div class="badge">${g?'★':'?'}</div><div><h3>${a[0]}</h3><p>${a[1]}</p></div><div class="hired" style="color:${g?'#2f9e5b':'var(--mute)'}">${g?'+5%':'Locked'}</div></div>`}).join('');}
  else{$('list').innerHTML=(eSub==='off'?offHtml():EMPS.map((e,i)=>[e,i]).sort((a,b)=>a[0].c-b[0].c).map(([e,i])=>`<div class="item"><div>${face(e.f,48)}</div><div><h3>${e.n}</h3><p>${e.d}</p>${ST_EMP.indexOf(i)>=0?'<p class="sta">'+LL('Also auto-collects at ','Ayrıca otomatik toplar: ')+dName(ST_EMP.indexOf(i))+'</p>':''}</div>
    ${S.emp[i]?trnBtn(i):`<button data-hire="${i}">${fmtM(empCost(i))}</button>`}</div>`).join(''));}
  updateButtons();modUI(true);}
function updateButtons(){const mx=mult==='max';document.querySelectorAll('[data-buy]').forEach(b=>{const i=+b.dataset.buy;if(b.classList.contains('snup')){const sp=b.lastChild,t=buyLab(i),n=b.firstChild,nt='+'+nOf(i);if(sp.textContent!==t)sp.textContent=t;if(n.textContent!==nt)n.textContent=nt;}else if(b.classList.contains('snop')){}else if(mx&&!b.dataset.lock){const t=buyLab(i);if(b.textContent!==t)b.textContent=t;}b.disabled=!!b.dataset.lock||(mx?maxN(i)<1:S.money<cost(i,mult));});modUI(false);
  document.querySelectorAll('[data-hire]').forEach(b=>{b.disabled=S.money<empCost(+b.dataset.hire);});
  document.querySelectorAll('[data-deco]').forEach(b=>{b.disabled=S.money<DECO[+b.dataset.deco].c;});
  document.querySelectorAll('#list .hqb [data-hq]').forEach(b=>{b.disabled=S.money<hqCost(+b.dataset.hq);});
  document.querySelectorAll('[data-prod]').forEach(b=>{b.disabled=!!b.dataset.lock||S.money<PRODUCTS[+b.dataset.prod].c;});}
$('list').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.dataset.hq!=null){hqAct(b.dataset.hq);return;}
  if(b.dataset.leg){legAct(b.dataset.leg);return;}
  if((b.dataset.asub||b.dataset.colr||b.dataset.colp)&&colAct(b))return;
  if(b.dataset.rd){rdStart(b.dataset.rd);return;}
  if(b.dataset.cert){certStart();return;}
  if(b.dataset.camp){campBuy(b.dataset.camp);return;}
  if(b.dataset.pile!==undefined){stCollect(+b.dataset.pile,b);return;}
  if(b.dataset.ac!==undefined){const i=+b.dataset.ac,c=acCost(i);if(S.money<c||stAuto(i))return;S.money-=c;if(!S.ac)S.ac={};S.ac[i]=1;S.money+=stPile()[i];S.pile[i]=0;sfx('build',20);say(LL('Auto-collector installed at '+DEPTS[i].n+'. Money now goes straight to the safe.',dName(i)+' istasyonuna otomatik toplayıcı kuruldu. Para artık doğrudan kasaya gidiyor.'),LL('Great','Süper'),null);renderList();updateUI();save();return;}
    if(b.dataset.buy!==undefined){const i=+b.dataset.buy,n=nOf(i),c=cost(i,n);if(mult==='max'&&maxN(i)<1)return;if(S.money>=c){S.money-=c;const was=S.lv[i];S.lv[i]+=n;S.lb+=n;if(S.done>=1)S.ug=1;drawScene();bldFlash(i);if(was===0)sfx('build',20);
    if(was===0&&i===0)say('Our first department is open! Now we build pumps even while I nap.','Great',null);
    else if(nextMile(was)!==nextMile(S.lv[i]))say(DEPTS[i].n+' sped up! Production doubled. All part of my plan, of course.','Of course',null);}}
  if(b.dataset.hire!==undefined){const i=+b.dataset.hire;if(S.money>=empCost(i)){S.money-=empCost(i);S.emp[i]=true;say(EMPS[i].n.split(' ').pop()+' joined the team! Welcome party? No? Okay.','Welcome',null);}}
  if(b.dataset.story!==undefined){playStory(+b.dataset.story);return;}
  if(b.dataset.out){const [k,v]=b.dataset.out.split(':');S.out[k]=v;drawScene();$('mNec').innerHTML=erol();sfx('pop');jump();renderList();save();return;}
  if(b.dataset.deco!==undefined){const i=+b.dataset.deco,d=DECO[i];if(S.money>=d.c&&!hasD(i)){S.money-=d.c;S.deco.push(i);drawScene();say(d.n+' added to the yard! Very classy. Like me.','Lovely',null);}}
  if(b.dataset.ipo){gApprove(LL('Go public','Halka arz'),LL('We sell 25% of the company. It comes out of my share, so make it count. Approved.',"Şirketin %25'ini satıyoruz. Benim payımdan çıkıyor, iyi değerlendirin. Onaylıyorum."),doIPO);return;}
  if(b.dataset.own){const d=+b.dataset.own/100,c=stakeVal()*5;if(d<0&&S.own>.56){S.own=Math.round((S.own+d)*100)/100;gain(c);sfx('buy');toast('Sold 5% for +'+fmtM(c));}
    else if(d>0&&S.own<1&&S.money>=c){S.own=Math.min(1,Math.round((S.own+d)*100)/100);S.money-=c;sfx('buy');toast('Bought back 5% for '+fmtM(c));}mkUI();save();return;}
  if(rivClick(b))return;if(offClick(b))return;if(b.dataset.alb!==undefined){const i=+b.dataset.alb;if(letOf(S.alb[i]))letOpen(i);return;}
  if(b.dataset.sb){const [t,f]=b.dataset.sb.split(':'),amt=Math.max(0,S.money)*+f;if(amt<=0)return;S.money-=amt;S.hold[t]=(S.hold[t]||0)+amt/S.px[t];S.basis[t]=(S.basis[t]||0)+amt;sfx('buy');mkUI();save();return;}
  if(b.dataset.ss){const t=b.dataset.ss,v=(S.hold[t]||0)*S.px[t],pl=v-(S.basis[t]||0);if(v<=0)return;S.money+=v;S.hold[t]=0;S.basis[t]=0;if(pl>0)S.trades=(S.trades||0)+1;
    sfx(pl>=0?'win':'fail');toast((pl>=0?'Sold with profit: +':'Sold at a loss: ')+fmtM(pl));mkUI();save();return;}
  if(b.dataset.prod!==undefined){const i=+b.dataset.prod,p=PRODUCTS[i];if(S.money>=p.c){S.money-=p.c;S.prod[i]=true;drawScene();say(p.n+' is now in production! Everyone at the trade fair will talk about it. My idea, obviously.','Awesome',null);}}
  sfx('buy',15);renderList();updateUI();save();});

/* ---------- orders ---------- */
function orderUI(){updBoard();guideUI();}

/* ---------- modal ---------- */
const mq=[];let mqT=0;function showM(){const m=mq[0];if(!m)return;if($('story').classList.contains('on')||hoOn||giftOn||gameOn){clearTimeout(mqT);mqT=setTimeout(showM,300);return;}$('mNec').innerHTML=m[4]==='l'?ENVSVG:m[4]==='g'?GULGUN:m[4]==='k'?face(EMPS[4].f,96).replace('<svg ','<svg x="-48" y="-118" '):erol();$('mT').textContent=m[0];if(m[3])$('mP').innerHTML=m[3];else $('mP').textContent=m[1];$('mB').textContent=m[2]||'Great';$('modal').classList.add('on');}
function modal(t,p,b,html,who){mq.push([t,p,b,html,who]);if(mq.length===1)showM();}
$('mB').addEventListener('click',()=>{mq.shift();$('modal').classList.remove('on');if(mq.length)setTimeout(showM,150);else if(S.skyIntro)setTimeout(skyIntro,450);});
const MOR=[{n:'Tea break',v:10,cd:60,c:()=>0},{n:'Team lunch',v:30,cd:180,c:()=>Math.max(500,income()*30)},{n:'Company picnic',v:100,cd:600,c:()=>Math.max(5000,income()*180)}];
const MSAY=['Tea for everyone! I made it myself. Well, the machine did.','Lunch is on the company! I ordered extra köfte for me.','Picnic time! I brought my famous potato salad. Nobody asked, but here it is.'];
function morUI(){const m=Math.floor(S.mor);$('morLab').textContent=m+'% · '+(S.mor>=80?'×1.25':'×1');const b=$('morBar');b.style.width=m+'%';b.style.background=S.mor>=80?'#2f9e5b':S.mor>=50?'var(--yel)':S.mor>=25?'#f08a24':'#e0342b';
  const now=Date.now();document.querySelectorAll('[data-mor]').forEach(x=>{const i=+x.dataset.mor,a=MOR[i],left=Math.ceil((S.mc[i]-now)/1000),c=a.c();
    x.innerHTML=a.n+'<small>'+(left>0?'Ready in '+left+' s':(c?fmtM(c):'Free')+' · +'+(i===2?'full':a.v+'%'))+'</small>';x.disabled=left>0||S.money<c||S.mor>=100;});}
document.querySelector('.mbtns').addEventListener('click',e=>{const x=e.target.closest('[data-mor]');if(!x||x.disabled)return;const i=+x.dataset.mor,a=MOR[i],c=a.c();if(S.money<c)return;
  S.money-=c;S.mor=Math.min(100,S.mor+a.v);S.mc[i]=Date.now()+a.cd*1000;S.mu++;sfx('buy',15);say(MSAY[i],'Thanks!',null);morUI();updateTasks();save();});
const QT=[{k:'acc',t:n=>'Accept '+n+' orders',n:()=>2+(Math.random()*2|0)},{k:'done',t:n=>'Deliver '+n+' order'+(n>1?'s':'')+' on time',n:()=>1+(Math.random()*3|0)},
  {k:'lb',t:n=>'Buy '+n+' department levels',n:()=>[10,20,30][Math.random()*3|0]},{k:'earned',t:n=>'Earn '+fmtM(n),n:()=>{const v=Math.max(5000,income()*600),p=10**Math.floor(Math.log10(v));return Math.ceil(v/p)*p}},
  {k:'fairs',t:()=>'Join a trade fair',n:()=>1},{k:'mu',t:n=>'Boost team morale '+n+' times',n:()=>2+(Math.random()*2|0)}];
function questsCheck(){const t=dstr(new Date());if(S.q.d===t&&S.q.l.length)return;const pool=[...QT.keys()].sort(()=>Math.random()-.5).slice(0,3);
  S.q={d:t,all:false,l:pool.map(i=>{const q=QT[i],n=q.n();return{i,n,b:S[q.k]||0,got:false}})};renderTasks();}
const qProg=q=>Math.min(q.n,(S[QT[q.i].k]||0)-q.b);
function renderTasks(){if(!S.q.l.length){$('tasks').innerHTML='';return;}$('tasks').innerHTML=`<p class="sub">Finish all 3 for a bonus investor (+10% production forever).</p>`+
  S.q.l.map((q,j)=>`<div class="task" id="q${j}"><div class="tt">${QT[q.i].t(q.n)}</div><div class="tp"></div><div class="prog"><i></i></div><button data-q="${j}">Claim</button></div>`).join('');updateTasks();}
function updateTasks(){const got=S.q.l.filter(q=>q.got).length,ready=S.q.l.filter(q=>!q.got&&qProg(q)>=q.n).length,ts=$('tSum');ts.textContent=ready?ready+' ready!':got+' / 3';ts.classList.toggle('hot',!!ready);S.q.l.forEach((q,j)=>{const el=$('q'+j);if(!el)return;const p=Math.max(0,qProg(q)),k=QT[q.i].k;el.classList.toggle('got',q.got);
  el.querySelector('.tp').textContent=q.got?'Done':(k==='earned'?fmtM(p)+' / '+fmtM(q.n):fmt(p)+' / '+fmt(q.n));el.querySelector('i').style.width=(q.got?100:p/q.n*100)+'%';
  const b=el.querySelector('button');b.disabled=q.got||p<q.n;b.textContent=q.got?'Claimed':'Claim';});}
$('tasks').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b||b.disabled)return;const q=S.q.l[+b.dataset.q];if(q.got||qProg(q)<q.n)return;
  q.got=true;S.tdone++;const g=Math.max(1000,income()*120);gain(g);sfx('win',[30,50,30]);toast('Task complete! +'+fmtM(g));
  if(!S.q.all&&S.q.l.every(x=>x.got)){S.q.all=true;S.inv++;modal('All tasks done!','You earned a bonus investor: +10% production forever. Mr. Erol: "I always said you were my best employee. Today, at least."','Great');}
  updateTasks();updateUI();save();});
const UNL=[['staff',()=>S.life>=1500,'New: Staff! Hire people to boost the factory.'],['tasks',()=>S.life>=3000,'New: Ms. Gülgün\'s targets! Finish the chain for +10% production forever.'],
  ['mor',()=>S.life>=8000,'New: Team morale! Happy staff build 25% faster.'],['prod',()=>S.life>=15000,'New: Products! Fancier pumps sell for more.'],
  ['fair',()=>S.life>=40000,'New: Trade fairs! One opens every few minutes.'],['style',()=>S.life>=20000,'New: Style! Dress up Mr. Erol and decorate the yard.'],['ipo',()=>S.life>=5e4,'New: Stock market! Trade shares and follow the news.']];
const has=k=>(S.un||[]).includes(k);
function applyUnl(){const vis={e:'staff',p:'prod',i:'ipo',s:'style'};document.querySelectorAll('.tabs button').forEach(b=>{const k=vis[b.dataset.tab];b.style.display=!k||has(k)?'':'none';});
  $('tasksBox').style.display='none';$('news').classList.toggle('on',has('ipo'));if(has('ipo')&&!$('newsTx').textContent)$('newsTx').textContent='The market is open. News will appear here.';$('morBox').style.display=has('mor')?'':'none';}
const EROL_Q=[["My idea, of course.","Benim fikrimdi tabii."],["Don't tell Ms. Gülgün it was actually her idea.","Gülgün Hanım'a söylemeyin, aslında onun fikriydi."],["I've been saying this for thirty years.","Bunu otuz yıldır söylüyorum."],["I'll prepare a presentation on it. Forty slides.","Bunun için bir sunum hazırlarım. Kırk slayt."],["I didn't wear my lucky tie for nothing today.","Uğurlu kravatımı bugün boşuna takmadım."],["The rivals will sweat when they hear this.","Rakipler bunu duyunca terleyecek."],["Writing it in my notebook: 'Erol was right again.'","Defterime yazıyorum: 'Erol yine haklıydı.'"],["Done. Bring on the next one.","Bunu da aldık, sıradaki gelsin."],["Tea first, then we conquer this too.","Önce bir çay, sonra bunu da fethederiz."],["Begüm, write this down. No, the other notebook.","Begüm, bunu not al. Hayır, öbür deftere."]];
function erolQ(){if(S.boss&&S.hoDone&&Math.random()<.4){const q=EROL_ADV[Math.random()*EROL_ADV.length|0];return LL(q[0],q[1]);}S.eq=((S.eq||0)+1)%EROL_Q.length;const q=EROL_Q[S.eq];return LL(q[0],q[1]);}
function unlocks(loud){if(!S.un)S.un=[];let ch=false;if(loud&&S.unQ&&S.unQ.length&&slotFree()){const u=UNL.find(x=>x[0]===S.unQ.shift());if(u){slotTake(150000);say(LL(u[2],TRD[u[2]]||u[2])+' '+LL('Mr. Erol: ','Erol Bey: ')+'"'+erolQ()+'"',LL('Nice','Güzel'),null);sfx('badge');}}UNL.forEach(u=>{if(!has(u[0])&&u[1]()){S.un.push(u[0]);if(u[0]==='fair'&&S.nextFair<60)S.nextFair=60;if(u[0]==='ipo')newsT=3;if(u[0]==='mor')S.mor=100;ch=true;if(loud){if(!S.unQ)S.unQ=[];S.unQ.push(u[0]);}}});if(ch){applyUnl();save();}}
const STK=[{t:'FRX',n:'Ferrox Steel',sec:['Steel','Çelik'],v:.018,dy:.0008},{t:'VLT',n:'Voltana Motors',sec:['Motors','Motorlar'],v:.022},{t:'VLV',n:'Valvio Valves',sec:['Valves','Vanalar'],v:.02,dy:.001},{t:'YPK',n:'Yapıkent Construction',sec:['Construction','İnşaat'],v:.026},
 {t:'TRB',n:'Turbo Diesel',tr:'Turbo Dizel',sec:['Diesel engines','Dizel motorlar'],v:.024,st:2},
 {t:'HDN',n:'Hidronet Utilities',tr:'Hidronet Su',sec:['Water utility','Su şebekesi'],v:.012,st:2,dy:.002},
 {t:'MDK',n:'Medikal Yapı',tr:'Medikal Yapı',sec:['Hospitals','Hastaneler'],v:.018,st:3,dy:.001},
 {t:'BLT',n:'Bulut Data',tr:'Bulut Veri',sec:['Data centers','Veri merkezleri'],v:.03,st:3},
 {t:'HVP',n:'Havaport Airports',tr:'Havaport',sec:['Airports','Havalimanları'],v:.02,st:4,dy:.0008},
 {t:'BKR',n:'Bakır Cable',tr:'Bakır Kablo',sec:['Copper & cable','Bakır ve kablo'],v:.026,st:4},
 {t:'KMS',n:'Sandoria Energy',tr:'Kumistan Enerji',sec:['Energy','Enerji'],v:.022,cn:1,dy:.0012},
 {t:'BZD',n:'Frostavia Cooling',tr:'Buzdiyar Soğutma',sec:['Cooling','Soğutma'],v:.02,cn:2}];
const STKM={};STK.forEach(k=>STKM[k.t]=k);
const stkN=k=>k.tr?LL(k.n,k.tr):k.n;
const stkOn=k=>!!k&&((S.mkL||[]).includes(k.t)||((k.st==null||stageIdx()>=k.st)&&(k.cn==null||Math.max(S.cnMax||0,S.cn||0)>=k.cn)));
const mkList=()=>STK.filter(stkOn);
const divRate=()=>mkList().reduce((a,k)=>a+(k.dy?(S.hold[k.t]||0)*(S.px[k.t]||0)*k.dy/60:0),0);
function newsShow(t){const tx=$('newsTx');if(!tx)return;tx.textContent=t;tx.style.animation='none';void tx.offsetWidth;tx.style.animation='';}
const DELTK={hosp:'MDK',dc:'BLT',muni:'HDN',air:'HVP',hotel:'YPK'};
function deliveryNews(tt){if(!has('ipo'))return;const k=STKM[DELTK[tt||'hotel']];if(!stkOn(k))return;mkInit();const d=.08+Math.random()*.06;S.px[k.t]*=1+d;const pc=Math.round(d*100),tn=TTN[tt||'hotel'];
  newsShow(LL('Pumpz delivered a '+tn[0]+' project: '+stkN(k)+' up '+pc+'%','Pumpz bir '+tn[1]+' projesi teslim etti: '+stkN(k)+' %'+pc+' yükseldi'));sfx('up');}
const NEWS=[
 {t:'Steel prices surge after a mine strike',s:{FRX:.12},cost:1.15},
 {t:'Steel glut drives prices down',s:{FRX:-.12},cost:.9},
 {t:'Construction boom: record building permits',s:{YPK:.12,VLV:.06},me:.06},
 {t:'Interest rates rise, builders worried',s:{YPK:-.1,FRX:-.04},me:-.04},
 {t:'New efficiency rules favor modern motors',s:{VLT:.12}},
 {t:'Copper shortage hits motor makers',s:{VLT:-.1},cost:1.08},
 {t:'Valve maker recalls a faulty batch',s:{VLV:-.14}},
 {t:'Fire safety law tightened: sprinklers now mandatory',s:{VLV:.06},me:.1},
 {t:'Rival pump maker faces a lawsuit',me:.07},
 {t:'Market jitters: investors nervous',s:{FRX:-.05,VLT:-.05,VLV:-.05,YPK:-.05},me:-.06},
 {t:'Data center wave boosts demand for cooling pumps',s:{VLT:.05},me:.08},
 {t:'Calm day on the stock exchange',s:{}},
 {t:'Diesel engine makers report record backlogs',s:{TRB:.12}},
 {t:'Emission rules squeeze diesel engine sales',s:{TRB:-.1,VLT:.04}},
 {t:'Drought pushes cities to invest in water networks',s:{HDN:.1,VLV:.05},me:.04},
 {t:'Water tariffs frozen by regulators',s:{HDN:-.08}},
 {t:'Government announces a hospital building program',s:{MDK:.12,YPK:.05},me:.05},
 {t:'Hospital project delayed by permits',s:{MDK:-.09}},
 {t:'Cloud demand slows for a quarter',s:{BLT:-.12}},
 {t:'AI boom: new data centers everywhere',s:{BLT:.14},me:.06},
 {t:'Air traffic recovers, airports expand terminals',s:{HVP:.12,YPK:.04}},
 {t:'Copper prices spike',s:{BKR:.12,VLT:-.05},cost:1.06},
 {t:'Copper prices cool down',s:{BKR:-.1,VLT:.04}},
 {t:'Sandoria finds a new gas field',s:{KMS:.14}},
 {t:'Heat wave in Frostavia: cooling demand soars',s:{BZD:.13}}];
let mkAcc=0,newsT=3;
function mkInit(){if(!S.mkL)S.mkL=[];S.cnMax=Math.max(S.cnMax||0,S.cn||0);mkList().forEach(k=>{if(!S.mkL.includes(k.t)){S.mkL.push(k.t);if(S.mkL.length>4&&has('ipo')){newsShow(LL('IPO: '+stkN(k)+' is now on the exchange','Halka arz: '+stkN(k)+' borsada'));toast(LL('New on the exchange: ','Borsada yeni: ')+stkN(k));if(tab==='i')setTimeout(renderList,50);}}if(!S.px[k.t])S.px[k.t]=60+Math.random()*80;if(!S.hist[k.t])S.hist[k.t]=[S.px[k.t]];if(S.hold[k.t]==null){S.hold[k.t]=0;S.basis[k.t]=0;}});}
function mkTick(dt){if(!has('ipo'))return;mkInit();
  mkList().forEach(k=>{const g=(Math.random()+Math.random()+Math.random()-1.5)*1.4;let p=S.px[k.t]*Math.exp(k.v*g);p+=(100-p)*.004;S.px[k.t]=Math.max(5,p);const h=S.hist[k.t];h.push(S.px[k.t]);if(h.length>40)h.shift();});
  S.sent=Math.min(1.8,Math.max(.5,(S.sent||1)*Math.exp(.012*(Math.random()+Math.random()+Math.random()-1.5)*1.4)+(1-(S.sent||1))*.004));
  newsT-=dt;if(newsT<=0&&rivAct().length&&Math.random()<.35){newsT=25+Math.random()*20;rivNews();}else if(newsT<=0){newsT=25+Math.random()*20;const NL=NEWS.filter(x=>!x.s||!Object.keys(x.s).length||Object.keys(x.s).some(t=>stkOn(STKM[t])));const n=NL[Math.random()*NL.length|0];
    Object.entries(n.s||{}).forEach(([t,d])=>{if(S.px[t]!=null&&stkOn(STKM[t]))S.px[t]*=1+d;});if(n.me)S.sent=Math.min(1.8,Math.max(.5,S.sent*(1+n.me)));
    {const dd=Object.entries(n.s||{}).filter(([t])=>stkOn(STKM[t])).reduce((a,[,b])=>a+b,0)+(n.me||0);if(has('ipo')&&dd)sfx(dd>0?'up':'down');}if(n.cost&&!(n.cost>1&&(S.ctrT||0)>0)){S.costMul=n.cost;S.cmT=90;}if(n.s&&n.s.FRX<0)setTimeout(hakanSteel,1500);const tx=$('newsTx');tx.textContent=n.t+(n.cost?(n.cost>1?' · Our costs +':' · Our costs −')+Math.round(Math.abs(n.cost-1)*100)+'% for 90 s':'');tx.style.animation='none';void tx.offsetWidth;tx.style.animation='';}
  {const dv=divRate()*dt;if(dv>0)gain(dv);}
  rivTick();if(tab==='i'){mkUI();rivUI();}}
function spark(h){const mn=Math.min(...h),mx=Math.max(...h),r=mx-mn||1;return `<svg viewBox="0 0 74 30"><polyline fill="none" stroke="${h[h.length-1]>=h[0]?'#2f9e5b':'#e0342b'}" stroke-width="2" points="${h.map((v,i)=>(i*74/Math.max(1,h.length-1)).toFixed(1)+','+(27-(v-mn)/r*24).toFixed(1)).join(' ')}"/></svg>`;}
function stakeVal(){return valuation()/100;}
function renderMarket(){mkInit();const st=stageIdx(),listed=S.ipo>0;
  let h=`<div class="ipo"><h3 style="margin:0;font-size:17px">Pumpz Inc. (PMPZ)</h3>`;
  if(!listed)h+=`<p>Not listed yet. Go public to sell 25% of the company for cash. Nothing resets. Shareholders then get part of your profits.</p><button data-ipo="1" ${st>=2?'':'disabled'}>${st>=2?'Go public (+'+fmtM(stakeVal()*25)+')':'Reach Regional Plant first'}</button>`;
  else h+=`<div class="fin"><span>Your stake</span><span id="mOwn"></span><span>Price of 1%</span><span id="mStake"></span><span>Market mood</span><span id="mSent"></span></div>
    <div class="bt" style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button data-own="-5" id="bSell">Sell 5%</button><button data-own="5" id="bBuy">Buy back 5%</button></div><p>You keep control above 51%. Buy back when the mood is low, sell when it is high.</p>`;
  h+=`</div><div class="ipo"><h3 style="margin:0;font-size:17px">Finances</h3><div class="fin" id="fin"></div></div>`;
  subFix();if(iSub==='riv'){h=rivHtml();$('list').innerHTML=h;rivUI();return;}
  if(iSub==='stk'){h=`<p class="note" style="text-align:left;margin:2px 4px 8px">${LL('Buy when the price is low, sell when it is high. Dividend stocks also pay you every minute.','Fiyat düşükken al, yükselince sat. Temettülü hisseler ayrıca her dakika para öder.')}</p>`;
  h+=mkList().map(k=>`<div class="stk"><div><h3>${stkN(k)}</h3><span class="tk">${k.t}</span> <span class="px" id="p_${k.t}"></span><div class="sct">${LL(k.sec[0],k.sec[1])}${k.dy?' · <b>'+LL('Dividend '+(k.dy*100).toFixed(2)+'%/min','Temettü %'+(k.dy*100).toFixed(2).replace('.',',')+'/dk')+'</b>':''}</div></div><div id="s_${k.t}"></div><div class="hl" id="h_${k.t}"></div>
    <div class="bt"><button data-sb="${k.t}:.1">Buy 10%</button><button data-sb="${k.t}:.5">Buy 50%</button><button data-ss="${k.t}">Sell all</button></div></div>`).join('');}
  $('list').innerHTML=h;mkUI();}
function mkUI(){const pct=x=>Math.round(x*100)+'%';
  if($('fin'))$('fin').innerHTML=`<span>Sales</span><span>${fmtM(income())}/s</span><span>Upkeep${(S.costMul||1)!==1?' ('+(S.costMul>1?'+':'−')+Math.round(Math.abs(S.costMul-1)*100)+'%)':''}</span><span class="neg">${fmtM(-upkeep())}/s</span><span>Salaries</span><span class="neg">${fmtM(-salaries())}/s</span>`+
    (divRate()>0?`<span>${LL('Stock dividends','Hisse temettüleri')}</span><span class="pos">+${fmtM(divRate())}/s</span>`:'')+(S.ipo>0?`<span>Shareholder dividends</span><span class="neg">${fmtM(-dividends())}/s</span>`:'')+(S.money<0?`<span>Bank loan interest</span><span class="neg">2.4%/min</span>`:'')+`<span class="tot">Net</span><span class="tot ${netInc()<0?'neg':'pos'}">${fmtM(netInc())}/s</span>`;
  if($('mOwn')){$('mOwn').textContent=pct(S.own);$('mStake').textContent=fmtM(stakeVal());$('mSent').textContent=(S.sent>=1?'▲ ':'▼ ')+pct(S.sent);$('mSent').className=S.sent>=1?'pos':'neg';
    $('bSell').disabled=S.own<=.56;$('bBuy').disabled=S.own>=1||S.money<stakeVal()*5;}
  mkList().forEach(k=>{if(!$('p_'+k.t))return;const p=S.px[k.t],h=S.hist[k.t];$('p_'+k.t).textContent=fmtM(p);$('s_'+k.t).innerHTML=spark(h);
    const sh=S.hold[k.t]||0,val=sh*p,pl=val-(S.basis[k.t]||0);$('h_'+k.t).innerHTML=sh>0?plLine((S.basis[k.t]||0)/sh,p,val,pl):LL('No shares','Hissen yok');
    document.querySelectorAll(`[data-sb^="${k.t}:"]`).forEach(b=>b.disabled=S.money<=0);const sb=document.querySelector(`[data-ss="${k.t}"]`);if(sb)sb.disabled=!(sh>0);});}
function doIPO(){if(S.ipo>0||stageIdx()<2)return;const c=stakeVal()*25;S.ipo=1;albMs('ipo');S.own=.75;gain(c);sfx('win',[40,60,40]);
  modal('Pumpz is public!','You sold 25% of the company for '+fmtM(c)+'. Shareholders now receive part of the profits. Mr. Erol: "I rang the bell. Twice."','Great');renderList();updateUI();save();}
const UB=[450,9000,150000,120000,6000,30000,4000];
const QR=[[6,60],[4,40],[1,4],[1,3],[10,200],[2,12],[10,80]];
const KM=[1.9,2.1,2.3,2.4,2.0,2.4,2.6];
const CL=[['Factory cooling line','Shopping mall','Logistics warehouse'],['Building circulation','Hospital','Office tower'],['Hotel project','Stadium','Airport'],['Airport','Data center','Hospital'],['Drainage project','Mine dewatering'],['Irrigation project','Water utility'],['Data center','Smart campus']];
const DL=['Dealer stock order','Distributor restock'];
const slots=()=>2+(S.emp[2]?1:0);
const capRate=()=>Math.max(rate(),.05);
const ordBusy=()=>!!(S.order&&S.order.done<S.order.need);
const estTxt=w=>rate()>.001?'~'+secs(w/rate()):'Tap to build';
const pScale=()=>{const c=Math.max(rate(),10),e=Math.pow(10,Math.floor(Math.log10(c)));return c>=3*e?3*e:e;};
const uWork=(p,sc)=>UB[p]*(sc||pScale())/1000;
const testDur=()=>Math.max(3,Math.round((S.emp[1]?10:20)*(rdH('t',0)?.75:1)*(rdH('t',2)?.5:1)));
const secs=x=>Math.max(0,Math.ceil(x))+' s';
let rcpt=null;
const DELQ=["Another delivery! Someone ring a bell. Not the stock exchange one, Begüm said no.","The truck is gone and so is my worry.","Customers love us. Mostly because of me.","Delivered on time. I'd like to thank myself."];
function cargoSvg(p){return p===2||p===3?'<rect x="3" y="188" width="34" height="4" fill="#3d4a44"/><rect x="5" y="179" width="13" height="9" rx="2" fill="#d7263d"/><circle cx="25" cy="182" r="6" fill="#d7263d" stroke="#8e1626" stroke-width="1.4"/><rect x="23" y="172" width="4" height="5" fill="#d7263d"/>':p===4||p===5?'<rect x="3" y="183" width="34" height="9" rx="4.5" fill="#2f9e5b" stroke="#1f6e40" stroke-width="1.4"/><rect x="27" y="183" width="3" height="9" fill="#1f6e40"/>':'';}
function shipFx(k,p){sfx(k||'ship');const g=document.getElementById('ship');if(g){const cg=g.querySelector('.cargo');if(cg)cg.innerHTML=cargoSvg(p);g.classList.remove('go');void g.getBBox();g.classList.add('go');}}
const latePen=o=>o.t<0?Math.min(.5,Math.floor(-o.t/10)*.05):0;
function calcOffer(o){o.uw=uWork(o.p,o.sc);o.need=o.q*o.uw;o.rev=o.need*price()*KM[o.p]*ordMul()*(o.ref?1.2:1)*Math.pow(.9,o.ext)*(o.pm||1);o.cost=o.free?0:o.rev*.3*(rdH('u',1)?.9:1)*matMul(false);o.d=Math.round(o.d0*(1+.5*o.ext)*logDl()*(chOn('tight')?.7:1));return o;}
function mkOffer(op){op=op||{};const av=S.prod.map((v,i)=>v?i:-1).filter(i=>i>=0);
  const dealer=op.dealer??(op.p==null&&Math.random()<.4);
  const p=op.p??(dealer?(S.prod[4]&&Math.random()<.4?4:0):(Math.random()<.8?av[Math.random()*av.length|0]:Math.min(6,av[av.length-1]+1)));
  const sc=pScale(),uw=uWork(p,sc),T=op.T??(40+Math.random()*80),[lo,hi]=dealer?[20,500]:QR[p];
  let q=op.q??Math.round(Math.max(rate(),1)*T/uw);q=Math.max(lo,Math.min(hi,q));if(dealer)q=Math.max(lo,Math.round(q/10)*10);
  const dur=q*uw/Math.max(rate(),.5),tight=Math.random()<.3;
  return calcOffer({id:Date.now()+Math.random(),kind:'std',dealer,c:op.c??(dealer?DL[Math.random()*DL.length|0]:CL[p][Math.random()*CL[p].length|0]),p,q,q0:q,sc,ext:0,
    d0:Math.max(20,Math.round(dur*(op.free?2.5:tight?1.2:1.45+Math.random()*.4))),ref:!!op.ref,free:!!op.free});}
const LL=(e,t)=>LANG==='tr'?t:e,cap=x=>x.charAt(0).toUpperCase()+x.slice(1);
const TT={hotel:{st:1,nk:1,rk:2.4,dk:1,p:2,q:1500,b:8,ic:'🏨',names:['Seaside resort','City hotel','Ski resort hotel']},
 muni:{st:1,nk:1.6,rk:2.0,dk:1.6,p:4,q:3200,b:12,ic:'🚰',names:['Municipal water network','Town water supply']},
 hosp:{st:2,nk:1.3,rk:2.8,dk:1,p:2,q:1900,b:9,ic:'🏥',names:['City hospital',"Children's hospital",'University hospital']},
 dc:{st:2,nk:1.2,rk:2.6,dk:.8,p:1,q:2400,b:6,ic:'🖥️',names:['Data center','Cloud campus']},
 air:{st:3,nk:3,rk:2.9,dk:1.2,p:3,q:5000,b:10,ic:'✈️',names:['Airport terminal','Cargo airport']}};
const ttOf=o=>TT[(o&&o.tt)||'hotel'];const isH=o=>!o.tt||o.tt==='hotel';
const tNeed=o=>o.need*(o.red?1.25:1),tRev=o=>o.rev*(o.red?(rdH('t',3)?1.55:1.4):1)*(o.v2?ordMul()*(rdH('i',4)?1.1:1)*(chDone('tight')?1.1:1):1)*(o.bm||1);
function TTX(k){if(TTX2[k])return TTX2[k]();return ({
 hosp:{main:LL('UL/FM fire pump + booster','UL/FM yangın pompası + hidrofor'),ext:LL('Diesel fire pump','Dizel yangın pompası'),extW:LL('diesel engine','dizel motor'),
  comps:[['⚙',LL('Electric fire pump (UL Listed)','Elektrikli yangın pompası (UL listeli)'),LL('our production','bizim üretim')],['⛽',LL('Diesel fire pump (FM Approved)','Dizel yangın pompası (FM onaylı)'),LL('external supply','dış tedarik')],['💧',LL('Booster set for clean water','Temiz su hidrofor seti'),LL('our production','bizim üretim')]],
  det:[LL('Fire pumps must be UL Listed and FM Approved','Yangın pompaları UL listeli ve FM onaylı olmalı'),LL('Controller: FM Approved, starts on pressure drop','Kontrol panosu: FM onaylı, basınç düşünce devreye girer'),LL('Booster set keeps patient floors at steady pressure','Hidrofor seti hasta katlarında basıncı sabit tutar'),LL('Acceptance: flow, pressure and certificate check','Kabul: debi, basınç ve sertifika kontrolü')],
  q:LL('Mr. Erol: "UL Listed, FM Approved, Erol Satisfied."','Erol Bey: "UL listeli, FM onaylı, Erol memnun."')},
 air:{main:LL('2 electric fire pumps + jockey','2 elektrikli yangın pompası + jokey'),ext:LL('Diesel fire pumps','Dizel yangın pompaları'),extW:LL('diesel engines','dizel motorlar'),
  comps:[['⚙',LL('2 electric main pumps','2 elektrikli ana pompa'),LL('our production','bizim üretim')],['⛽',LL('2 diesel backup pumps','2 dizel yedek pompa'),LL('external supply','dış tedarik')],['◎',LL('Jockey pump','Jokey pompa'),LL('from stock','stoktan')]],
  det:[LL('Sprinkler and hydrant network for the terminal','Terminalin sprinkler ve hidrant şebekesi'),LL('Two duty pumps share 5,000 L/min','İki ana pompa 5.000 L/dk yükü paylaşır'),LL('Diesel backups start on power loss','Elektrik kesilince dizel yedekler devreye girer'),LL('Acceptance: full-flow test at 10 bar','Kabul: 10 barda tam debi testi')],
  q:LL('Mr. Erol: "Next time we fly too. Economy class, obviously."','Erol Bey: "Bir dahaki sefere biz de uçarız. Ekonomi sınıfı tabii."')},
 dc:{main:LL('Chilled water pumps','Soğutma suyu pompaları'),ext:LL('Frequency drives','Frekans invertörleri'),extW:LL('frequency drives','frekans invertörleri'),
  comps:[['❄',LL('Inline chilled water pumps','Inline soğutma pompaları'),LL('our production','bizim üretim')],['⚡',LL('Frequency drives','Frekans invertörleri'),LL('external supply','dış tedarik')],['◎',LL('Pressure control','Basınç kontrolü'),LL('from stock','stoktan')]],
  det:[LL('Cooling loop: 2,400 L/min at 6 bar','Soğutma hattı: 6 barda 2.400 L/dk'),LL('Servers never sleep: the loop runs 24/7','Sunucular uyumaz: hat 7/24 çalışır'),LL('N+1: a standby pump takes over if one fails','N+1: biri arızalanırsa yedek pompa devralır'),LL('Acceptance: flow test and failover check','Kabul: debi testi ve yedeklilik kontrolü')],
  q:LL('Mr. Erol: "Metin, what is the cloud again? Never mind, we cooled it."','Erol Bey: "Metin, bulut neydi? Neyse, soğuttuk."')},
 muni:{main:LL('Submersible + turbine pumps','Dalgıç + dikey türbin pompalar'),ext:LL('Large motors','Büyük motorlar'),extW:LL('large motors','büyük motorlar'),
  comps:[['🌊',LL('Submersible well pumps','Dalgıç kuyu pompaları'),LL('our production','bizim üretim')],['⚙',LL('Vertical turbine booster','Dikey türbin pompası'),LL('our production','bizim üretim')],['⚡',LL('Large motors','Büyük motorlar'),LL('external supply','dış tedarik')]],
  det:[LL('Wells feed the town reservoir','Kuyular kasabanın deposunu besler'),LL('Turbine pumps lift water to the hill tank','Türbin pompalar suyu tepedeki depoya basar'),LL('Relaxed deadline, steady work','Rahat termin, düzenli iş'),LL('Acceptance: 3,200 L/min at 12 bar','Kabul: 12 barda 3.200 L/dk')],
  q:LL('Mr. Erol: "The whole town drinks our water. I tried it. Very wet."','Erol Bey: "Bütün kasaba bizim suyu içiyor. Ben de içtim, gayet ıslak."')}})[k];}
const CITY=[['Flow Harbor','Debi Limanı',62,112],['Pressure Hill','Basınçtepe',130,52],['Valveton','Vanakent',200,86],['Impeller Plain','Pervane Ovası',146,124],['Gasket Village','Salmastra Köyü',236,140],['Cavitation Cove','Kavitasyon Koyu',92,160],['Bearington','Rulmanlı',258,56],['Gauge Island','Manometre Adası',286,176]];
const cityN=i=>LL(CITY[i][0],CITY[i][1]);
const CTRY=[['Homeland','Anavatan'],['Sandoria','Kumistan'],['Frostavia','Buzdiyar']];
const ctryN=n=>{const c=CTRY[n%3];return LL(c[0],c[1])+(n>=3?' '+(Math.floor(n/3)+1):'');};
const PAL=[{ground:'#e8b15a',ground2:'#d99a45',roof:'#7b2e22',hall:'#c9503a',win:'#ffe7a3',land:'#cfe6b0'},{ground:'#f2d38c',ground2:'#e3b866',roof:'#8a4a24',hall:'#d0703e',win:'#ffe7a3',land:'#f1d79b'},{ground:'#eef3f7',ground2:'#cdd9e4',roof:'#3f5573',hall:'#b7483a',win:'#fff1b8',land:'#eef3f8'}];
function mkTender(first,ref,force){const o=mkTender0(first,ref,force);if(!first&&!ref&&Math.random()<.5)openT(o);return o;}
function mkTender0(first,ref,force){const st=stageIdx();let k='hotel';if(force&&TT[force.tt])k=force.tt;else if(!first&&!ref){const ks=Object.keys(TT).filter(x=>ttOk(x,st)&&x!==S.lastTT);k=(ks.length?wPick(ks):'hotel');}
  const t=TT[k],sc=pScale(),need=150000*sc/1000*t.nk;S.lastTT=k;const m=S.map||[],fr=CITY.map((_,i)=>i).filter(i=>!m.includes(i)),pool=fr.length?fr:CITY.map((_,i)=>i);
  return {id:Date.now()+Math.random(),kind:'hotel',tt:k,rum:force?1:0,city:force&&force.city!=null?force.city:pool[Math.random()*pool.length|0],c:ref?'Grand hotel chain, 2nd hotel':first?'Grand hotel chain':t.names[Math.random()*t.names.length|0],need,sc,T:need/Math.max(rate(),.1),ref:!!ref,red:false,
    v2:1,rev:need*price()*t.rk*(1+.1*Math.min(5,S.refs||0))*(ref?1.2:1)};}
function tPlan(o,k){const A=k==='A',dk=ttOf(o).dk,N=tNeed(o),Rv=tRev(o),T=N/Math.max(rate(),.1),cost=Rv/(o.bm||1)*(A?.35:.2)*(rdH('u',1)?.9:1)*matMul(true),wait=A?0:Math.round(Math.max(40,T*1.5)*logWait()),d0=A?T*1.3+testDur()+20:wait+T*.5+testDur()+20,est=Math.max(T,wait)+testDur(),d=Math.round(Math.max(d0*dk,est+15)*(rdH('t',1)?1.1:1)*(chOn('tight')?.7:1));return {cost,d,wait,est,net:Rv-cost};}
function fillBoard(){if(!S.offers)S.offers=[];
  if(!S.offers.length&&!S.order&&(S.life||0)<2000&&!S.acc){S.offers=[mkOffer({p:0,dealer:true,q:20,free:true,c:'Local farm irrigation'}),mkOffer({p:0,dealer:true})];S.offers[0].q=S.offers[0].q0=6;S.offers[0].d0=240;calcOffer(S.offers[0]);return;}
  const std=S.offers.filter(o=>o.kind==='std');if(std.length<slots())S.offers.push(dlOffer()||mkOffer());
  const ok=S.offers.filter(o=>o.kind==='std'&&S.prod[o.p]);if(!ok.length&&S.offers.length){const i=S.offers.findIndex(o=>o.kind==='std');if(i>=0)S.offers[i]=mkOffer({p:0,dealer:true});}}
function orderTick(dt){modTick(dt);
  if(stageIdx()>=1&&!S.tenderShown){S.tenderShown=1;S.offers.unshift(mkTender(true));toast('New tender: Grand hotel chain');sfx('badge');}
  else if(S.tenderShown&&S.nextTender>0&&stageIdx()>=1){S.nextTender-=dt;if(S.nextTender<=0&&!S.offers.some(o=>o.kind==='hotel')&&!(S.order&&S.order.kind==='hotel')){const rm=S.rumor;const t=mkTender(false,false,rm);S.rumor=null;S.offers.unshift(t);if(rm)toast(LL('The tender Mr. Erol heard about is here: ','Erol Bey\'in duyduğu ihale geldi: ')+cityN(t.city));else toast('New tender: '+t.c);mapSig='';}}
  S.boardT-=dt;if(S.boardT<=0){S.boardT=20;fillBoard();}
  const o=S.order;if(!o)return;const t0=o.t;if(!(o.kind==='hotel'&&o.stage!=='test'&&o.done>=o.need&&o.wait<=0))o.t-=dt;if(t0>=0&&o.t<0)sfx('late',30);
  if(!o.mtried&&S.emp[0]&&!o.free&&(o.paid||0)>0&&!$('bubble').classList.contains('on')&&o.stage!=='test'){const pr=o.done/o.need;if(pr>.15&&pr<.6){o.mtried=1;if(Math.random()<.6)rizaMaint(o);}}
  if(o.kind==='hotel'){if(o.wait>0)o.wait-=dt;if(o.stage==='test'){o.test-=dt;if(o.test<=0)hotelDone();}return;}
  if(o.done>=o.need){const pen=latePen(o),pay=o.rev*(1-pen);stPay(pay);if(o.hq!=null)S.hqDel=(S.hqDel||0)+1;if(pen===0)S.done++;
    rcpt={id:Date.now(),c:o.c,coll:pay,mat:o.paid||0,pen:o.rev*pen,q:DELQ[Math.random()*DELQ.length|0]};setTimeout(()=>{rcpt=null;bSig='';updBoard();},12000);
    S.order=null;if(bchK==='m')closeB();drawScene();shipFx('deliver',o.p);setExpr('xh',4000);S.boardT=Math.min(S.boardT,4);renderList();save();}}
function hotelDone(){const o=S.order,pen=latePen(o),pay=o.rev*(1-pen);stPay(pay);if(!pen)S.done++;S.refs=(S.refs||0)+1;S.order=null;if(bchK==='m')closeB();S.nextTender=(360+Math.random()*180)*(evNow()&&evNow().k==='fsw'?.6:1);tPass=true;drawnStage=-1;drawScene();shipFx('fanfare',ttOf(o).p);setExpr('xh',5000);setTimeout(()=>{tPass=false;drawnStage=-1;drawScene();},4500);
  if(!S.tst1&&S.emp[1]){S.tst1=1;setTimeout(()=>{selinShow(LL('Pressure settled. All good.','Basınç oturdu. Tamamdır.'),2600);setTimeout(()=>{if(!(S.selinT>0))$('selin').classList.remove('on');},2800);},500);}
  if(!S.ref2&&isH(o)){S.ref2=1;S.offers.unshift(mkTender(false,true));}
  if(!S.map)S.map=[];const nr=o.city!=null&&!S.map.includes(o.city);if(nr)S.map.push(o.city);
  deliveryNews(o.tt);albTender(o);
  {const k=o.tt||'hotel';if(!S.sky)S.sky=[];if(!S.sky.includes(k)){S.sky.push(k);if(k==='hotel'&&!S.skyShown)S.skyIntro='hotel';}S.tl=1;drawnStage=-1;drawScene();}
  const t=ttOf(o),loc=LANG==='tr'?'tr-TR':'en-US',mf=Math.round(t.q*(.995+Math.random()*.025)),mb=(t.b+Math.random()*.2).toFixed(1);let L;
  if(isH(o))L=['Target: 1,500 L/min @ 8 bar','Measured: '+mf.toLocaleString(loc)+' L/min @ '+mb+' bar','Result: Passed ✓'];
  else{L=[LL('Target: '+t.q.toLocaleString(loc)+' L/min @ '+t.b+' bar','Hedef: '+t.q.toLocaleString(loc)+' L/dk @ '+t.b+' bar'),'Measured: '+mf.toLocaleString(loc)+' L/min @ '+mb+' bar'];
    if(o.tt==='hosp')L.push(LL('Fire pumps: UL Listed ✓','Yangın pompaları: UL listeli ✓'),LL('Controller: FM Approved ✓','Kontrol panosu: FM onaylı ✓'));
    if(o.tt==='dc'&&o.red)L.push(LL('Failover test: standby pump took over ✓','Yedeklilik testi: bekleyen pompa devraldı ✓'));L.push('Result: Passed ✓');}
  L.push(S.emp[1]?'Selin shortened the test from 20 s to 10 s.':'The test took 20 s. Selin would halve it.','Collected: '+fmtM(pay),'Materials: '+fmtM(-(o.paid||0)));
  if(pen)L.push('Late penalty: '+fmtM(-o.rev*pen));L.push('Net profit: '+fmtM(pay-(o.paid||0)));
  if(nr)L.push(LL('Region won: '+cityN(o.city)+' · +5% production forever','Bölge kazanıldı: '+cityN(o.city)+' · kalıcı +%5 üretim'));
  L.push('Reference card earned: '+o.c);L.push(isH(o)?'Mr. Erol: "Our first big delivery! Cake for everyone. Begüm, is cake legal?"':TTX(o.tt).q);
  {const mt=nr?LL('Delivered! Region won','Teslim edildi! Bölge kazanıldı'):'Delivered! Reference card earned',mh='<div class="rl">'+L.map(x=>'<div>'+x+'</div>').join('')+'</div>';setTimeout(()=>modal(mt,'','Hooray',mh),1500);}mapSig='';mapUI();renderList();save();}
/* ================= Module hub =================
   Every add-on module plugs in here, so the core loop stays short:
   rivals & M&A · Gülgün · R&D · offices · album · golden pump/skills/cat ·
   quiz/new tenders/UL-FM · line balance/campus · dealers/challenges ·
   seasons/events/megaproject · tidy (sub tabs, scene slot, toasts, intros) */
function modTick(dt){bkTick();epTick();epUI();gTick(dt);rdTick();offTick(dt);if(S.campT>0)S.campT-=dt;gpTick(dt);qzTick(dt);certTick();balTick(dt);seaTick(dt);megaTick();introTick(dt);}
let modT=0;
function modUI(force){stUI();const n=performance.now();if(!force&&n-modT<250)return;modT=n;pileUI();resUI();rdUI();kaanUI();offButtons();skUI();certUI();campBtns();dlUI();chUI();megaUI();}
/* ---------- Rival pump companies, open tenders, M&A ---------- */
const RIVS=[[
 {t:'CRK',n:'Fortune Wheel Pumps',tr:'Çarkıfelek Pompa',pr:.84,tc:.42,vm:.6,col:'#d4a017',q:['"Fortune Wheel again! Their price is a lottery and somehow they always win it."','"Yine Çarkıfelek! Fiyatları piyango, nasılsa hep onlara çıkıyor."']},
 {t:'SLM',n:'Gasket Pumps',tr:'Salmastra Pompa',pr:1.1,tc:.86,vm:1.2,col:'#6b4a8a',bt:{hosp:.08,muni:.06},q:['"Gasket. Forty years of references. I have forty years of... ties."','"Salmastra. Kırk yıllık referans. Bende de kırk yıllık... kravat var."']},
 {t:'KVT',n:'Cavitation Pumps',tr:'Kavitasyon Pompa',pr:.92,tc:.58,vm:.8,col:'#2b6cb0',q:['"Cavitation won? Their deliveries arrive in bubbles. Late bubbles."','"Kavitasyon mu aldı? Teslimatları kabarcık kabarcık gelir. Geç gelen kabarcık."']},
 {t:'FSK',n:'Fountain Pumps',tr:'Fıskiye Pompa',pr:.96,tc:.55,vm:.7,home:2,col:'#2f9e5b',q:['"Fountain. In their home town even the mayor waters his garden with them."','"Fıskiye. Kendi şehrinde belediye başkanı bile bahçesini onlarla sular."']},
 {t:'BRO',n:'Baro Pumps',tr:'Baro Pompa',pr:1.02,tc:.92,vm:2,st:3,col:'#3a2a20',bt:{dc:.06,air:.08},q:['"Baro. UL, FM and a very serious logo. We will get them next time."','"Baro. UL, FM ve çok ciddi bir logo. Bir dahakine onları da hallederiz."']}],
[{t:'SRP',n:'Mirage Pumps',tr:'Serap Pompa',pr:.82,tc:.44,vm:.7,col:'#e3a33c',q:['"Mirage won. Their pumps look great from far away."','"Serap aldı. Pompaları uzaktan çok güzel görünüyor."']},
 {t:'VAH',n:'Oasis Pumps',tr:'Vaha Pompa',pr:1.08,tc:.86,vm:1.3,col:'#2f8a6e',bt:{muni:.08},q:['"Oasis. The only water in the desert, and they know it."','"Vaha. Çölde tek su onlarda, biliyorlar da."']},
 {t:'KFP',n:'Sandstorm Pumps',tr:'Kum Fırtınası Pompa',pr:.93,tc:.6,vm:.9,col:'#a0702e',q:['"Sandstorm. I still have sand in my mustache from their bid."','"Kum Fırtınası. Teklifleri yüzünden bıyığımda hâlâ kum var."']},
 {t:'KRV',n:'Caravan Pumps',tr:'Kervan Pompa',pr:.95,tc:.56,vm:.8,home:5,col:'#7b4a2a',q:['"Caravan. They deliver by camel and the customers love it."','"Kervan. Deveyle teslim ediyorlar, müşteri de bayılıyor."']},
 {t:'SCK',n:'Heatwave Pumps',tr:'Sıcak Hava Pompa',pr:1.03,tc:.9,vm:2,st:3,col:'#c0392b',bt:{dc:.06,air:.08},q:['"Heatwave. Even their quotes make me sweat."','"Sıcak Hava. Tekliflerini görünce bile terledim."']}],
[{t:'KRT',n:'Snowball Pumps',tr:'Kartopu Pompa',pr:.83,tc:.44,vm:.7,col:'#5b9bc8',q:['"Snowball. Their price keeps rolling downhill."','"Kartopu. Fiyatları yokuş aşağı yuvarlanıyor."']},
 {t:'BZK',n:'Icebreaker Pumps',tr:'Buzkıran Pompa',pr:1.06,tc:.88,vm:1.5,col:'#2f4a6e',bt:{dc:.08},q:['"Icebreaker. Cold people, warm references."','"Buzkıran. Kendileri soğuk, referansları sıcak."']},
 {t:'ANT',n:'Antifreeze Pumps',tr:'Antifriz Pompa',pr:.95,tc:.62,vm:.9,col:'#3f9a7a',q:['"Antifreeze. Nothing freezes them, not even my stare."','"Antifriz. Hiçbir şey dondurmuyor onları, benim bakışım bile."']},
 {t:'KZK',n:'Sled Pumps',tr:'Kızak Pompa',pr:.96,tc:.55,vm:.8,home:6,col:'#b7483a',q:['"Sled. At home they slide straight to the contract."','"Kızak. Kendi şehrinde sözleşmeye kayarak gidiyorlar."']},
 {t:'KUT',n:'Polar Pumps',tr:'Kutup Pompa',pr:1.03,tc:.9,vm:2,st:3,col:'#1f3a5a',bt:{dc:.06,air:.08},q:['"Polar. Big, white and very hard to move. Like my uncle."','"Kutup. Büyük, beyaz ve yerinden oynatılmıyor. Dayım gibi."']}]];
const RIVM={};RIVS.flat().forEach(r=>RIVM[r.t]=r);
const RNEWS=[
 {k:'cut',px:-.06,pr:-.08,tc:0,en:n=>n+' slashes prices again',tr:n=>n+' yine fiyat kırdı',h:['cheaper bids','daha ucuz teklif']},
 {k:'ref',px:.08,pr:0,tc:.08,en:n=>n+' lands a big hospital reference',tr:n=>n+' büyük bir hastane referansı aldı',h:['stronger technical score','teknik puanı güçlü']},
 {k:'late',px:-.1,pr:0,tc:-.1,en:n=>n+"'s delivery is late, customer furious",tr:n=>n+' teslimatı geciktirdi, müşteri kızgın',h:['weaker technical score','teknik puanı zayıf']},
 {k:'fight',px:-.08,pr:.07,tc:0,en:n=>n+': boardroom fight, prices go up',tr:n=>n+"'da yönetim kavgası: fiyatlar yükseldi",h:['pricier bids','daha pahalı teklif']},
 {k:'exp',px:.06,pr:-.04,tc:.04,en:n=>n+' opens a new production line',tr:n=>n+' yeni üretim hattı açtı',h:['stronger and cheaper','daha güçlü ve ucuz']}];
const RNK={};RNEWS.forEach(x=>RNK[x.k]=x);
function rivNews(){const L=rivAct();if(!L.length)return;rivInit();const r=L[Math.random()*L.length|0],n=RNEWS[Math.random()*RNEWS.length|0];
  S.px[r.t]=(S.px[r.t]||100)*(1+n.px);if(!S.rmod)S.rmod={};S.rmod[r.t]={k:n.k,pr:n.pr,tc:n.tc};
  newsShow(LL(n.en(r.n),n.tr(r.tr))+' · '+LL('next tender: ','sonraki ihalede: ')+LL(n.h[0],n.h[1]));sfx(n.px>=0?'up':'down');
  S.offers.forEach(f=>{if(f.op&&!f.bid&&f.rv&&f.rv.includes(r.t))f.ch=bidChance(f);});bSig='';}
const rmodOf=t=>(S.rmod||{})[t]||{};

const rivN=r=>LL(r.n,r.tr);
const rivAll=()=>RIVS[(S.cn||0)%3].filter(r=>stageIdx()>=(r.st||0));
const rivAct=()=>rivAll().filter(r=>!(S.acqC||[]).includes(r.t));
const BIDS={A:[.85,'Aggressive','Agresif'],B:[1,'Balanced','Dengeli'],C:[1.1,'High profit','Yüksek kâr']};
function myTech(f){const ha=f.tt==='hosp'||f.tt==='air';return Math.min(.97,.45+.035*Math.min(rdH('i',2)?8:5,S.refs||0)+(S.emp[1]?.04:0)+((S.map||[]).includes(f.city)?.04:0)+(ha&&S.prod[2]?.04:0)+(ha&&rdH('i',1)?.05:0)+(rdH('i',0)?.03:0)+(rdH('t',4)?.03:0)+((ha||f.tt==='ref')&&(S.cert||0)>=5?.04:0)+Math.min(.05,.01*Math.floor((S.qzOk||0)/5)));}
function rivTech(r,f){return Math.min(.97,r.tc+.04*stageIdx()+((r.bt||{})[f.tt]||0)+(r.home!=null&&r.home===f.city?.25:0));}
function bidDraw(f,k){const rows=[{me:1,p:BIDS[k][0],tc:myTech(f)}];
  (f.rv||[]).forEach(t=>{const r=RIVM[t],m=rmodOf(t);if(r)rows.push({t,p:(r.pr+.18+(m.pr||0))*(.86+Math.random()*.28),tc:Math.max(.2,Math.min(.97,rivTech(r,f)+(m.tc||0)+(Math.random()-.5)*.3))});});
  const mn=Math.min(...rows.map(x=>x.p));rows.forEach(x=>x.sc=Math.max(.05,x.tc-.8*(x.p-mn)));rows.sort((a,b)=>b.sc-a.sc);return rows;}
function bidChance(f){const o={};Object.keys(BIDS).forEach(k=>{let w=0;for(let i=0;i<300;i++)if(bidDraw(f,k)[0].me)w++;o[k]=Math.round(w/3);});return o;}
function openT(f){const pool=rivAct();if(!pool.length)return;const n=Math.min(pool.length,stageIdx()>=3?4:stageIdx()>=2?3:2);let p=pool.slice().sort(()=>Math.random()-.5);
  const h=p.find(r=>r.home===f.city);if(h)p=[h,...p.filter(r=>r!==h)];f.op=1;f.rv=p.slice(0,n).map(r=>r.t);f.ch=bidChance(f);}
function bidHtml(f){if(!f.ch)f.ch=bidChance(f);const pc=v=>LANG==='tr'?'%'+v:v+'%';
  return `<div class="strat bid"><b>${LL('Open tender · '+f.rv.length+' rivals are bidding','Açık ihale · '+f.rv.length+' rakip teklif veriyor')}</b><p>${f.rv.map(t=>{const m=rmodOf(t),h=m.k&&RNK[m.k];return rivN(RIVM[t])+(rdH('i',3)?' <small>('+LL('tech ','teknik ')+Math.round(Math.min(.97,rivTech(RIVM[t],f)+(m.tc||0))*100)+')</small>':'')+(h?' <b>📰 '+LL(h.h[0],h.h[1])+'</b>':'');}).join(' · ')}</p>
  <p>${LL('Winner: price + technical score. Your technical score: ','Kazanan: fiyat + teknik puan. Senin teknik puanın: ')}<b>${Math.round(myTech(f)*100)}</b></p>
  <p class="note" style="text-align:left">${LL('Reference cards, Selin, a won region and UL/FM products raise it. Losing costs nothing.','Referans kartları, Selin, kazanılmış bölge ve UL/FM ürünler puanı yükseltir. Kaybetmenin cezası yok.')}</p>
  <div class="bids">${Object.keys(BIDS).map(k=>`<button data-bid="${f.id}:${k}"${k==='B'?'':' class="ghost"'}><b>${LL(BIDS[k][1],BIDS[k][2])}</b><small>${fmtM(tRev(f)*BIDS[k][0])}</small><small>~${pc(f.ch[k])} ${LL('chance','şans')}</small></button>`).join('')}</div></div>`;}
function bidOpen(f,k){if(!f||!f.op||f.bid||!BIDS[k])return;const base=tRev(f),rows=bidDraw(f,k),win=rows[0].me,pct=x=>Math.round(x*100);if(S.rmod)f.rv.forEach(t=>delete S.rmod[t]);
  const tb='<table class="bidT"><tr><th>'+LL('Company','Firma')+'</th><th>'+LL('Bid','Teklif')+'</th><th>'+LL('Tech','Teknik')+'</th><th>'+LL('Score','Puan')+'</th></tr>'+
    rows.map((x,i)=>`<tr class="${x.me?'me':''}${i===0?' w':''}"><td>${i===0?'🏆 ':''}${x.me?'Pumpz':rivN(RIVM[x.t])}</td><td>${fmtM(base*x.p)}</td><td>${pct(x.tc)}</td><td><b>${pct(x.sc)}</b></td></tr>`).join('')+'</table>';
  if(win){f.bid=k;f.bm=BIDS[k][0];S.tWon=(S.tWon||0)+1;const mk=has('ipo');if(mk)f.rv.forEach(t=>{if(S.px[t])S.px[t]*=.86+Math.random()*.05;});
    sfx('win',[30,50,30]);setExpr('xh',4000);
    modal(LL('Bids opened: we won!','Teklifler açıldı: kazandık!'),'',LL('Choose a plan','Plan seç'),tb+'<p class="note" style="text-align:left">'+LL('Mr. Erol: "Envelope opened, champagne opened. Begüm, put the champagne back."','Erol Bey: "Zarf açıldı, şampanya açıldı. Begüm, şampanyayı geri koy."')+(mk?'<br>'+LL("The losers' shares dropped on the exchange. Cheaper to buy now.",'Kaybedenlerin hissesi borsada düştü. Toplamak için iyi zaman.'):'')+'</p>');}
  else{const r=RIVM[rows[0].t];S.offers=S.offers.filter(x=>x!==f);S.nextTender=200+Math.random()*100;S.tLost=(S.tLost||0)+1;if(has('ipo')&&S.px[r.t])S.px[r.t]*=1.06;
    sfx('fail');setExpr('xs',4000);mapSig='';
    modal(LL('Bids opened','Teklifler açıldı'),'',LL('Next time','Bir dahakine'),tb+'<p class="note" style="text-align:left">'+LL(rivN(r)+' won this one. No penalty, the next tender is on its way.',rivN(r)+' bu ihaleyi aldı. Ceza yok, sıradaki ihale yolda.')+'<br>'+LL('Mr. Erol: ','Erol Bey: ')+LL(r.q[0],r.q[1])+'</p>');}
  bSig='';renderBoard();updateUI();save();}
function rivInit(){if(!S.rown)S.rown={};if(!S.rbas)S.rbas={};if(!S.acqC)S.acqC=[];if(!S.acqB)S.acqB=[];if(!S.px)S.px={};if(!S.hist)S.hist={};rivAll().forEach(r=>{if(!S.px[r.t])S.px[r.t]=100;if(!S.hist[r.t])S.hist[r.t]=[S.px[r.t]];});}
function rivTick(){rivInit();rivAll().forEach(r=>{if(S.acqC.includes(r.t))return;const g=(Math.random()+Math.random()+Math.random()-1.5)*1.4;let p=S.px[r.t]*Math.exp(.02*g);p+=(100-p)*.006;S.px[r.t]=Math.max(20,p);const h=S.hist[r.t];h.push(p);if(h.length>40)h.shift();});}
const rivVal=r=>Math.max(2e4,baseRate()*price()*1500)*r.vm*(S.px[r.t]||100)/100;
const premium=r=>rivVal(r)*.25*(S.emp[7]?.5:1);
function plLine(buy,now,val,pl){const c=buy>0?now/buy-1:pl/Math.max(1,val),up=c>-.0005,pc=Math.abs(c*100).toFixed(1),ps=LANG==='tr'?'%'+pc.replace('.',','):pc+'%';
  return (buy>0?`<div class="pl">${LL('Bought','Alış')} ${fmtM(buy)} → ${LL('now','şimdi')} ${fmtM(now)} <b class="${up?'pos':'neg'}">${up?'▲':'▼'} ${ps}</b></div>`:'')+`<div class="pl">${LL('Value','Değer')} ${fmtM(val)} · ${LL(up?'Profit':'Loss',up?'Kâr':'Zarar')} <b class="${up?'pos':'neg'}">${up?'+':'−'}${fmtM(Math.abs(pl))}</b></div>`;}
function rivHtml(){rivInit();const L=rivAll();if(!L.length)return '';
  let h=`<h3 class="sec">${LL('Rival pump companies','Rakip pompa firmaları')} <small>${LL('reach 51% to take over',"%51'e ulaş, satın al")}</small></h3>`;
  h+=L.map(r=>{const t=r.t;if(S.acqC.includes(t))return `<div class="stk acq"><div><h3>✓ ${rivN(r)}</h3><span class="tk">${t}</span><div class="sct">${LL('Ours now · factory joined the campus · +10% production','Artık bizim · fabrikası kampüse katıldı · +%10 üretim')}</div></div></div>`;
    const own=S.rown[t]||0,sell=`<button data-rs="${t}">${LL('Sell stake','Payı sat')}</button>`;
    return `<div class="stk riv"><div><h3>${rivN(r)}</h3><span class="tk">${t}</span> <span class="px" id="rp_${t}"></span><div class="sct">${LL('Stake','Payın')} <b>${LANG==='tr'?'%'+Math.round(own*100):Math.round(own*100)+'%'}</b> · ${LL('Tech','Teknik')} ${Math.round(r.tc*100)}${r.home!=null?' · 📍 '+cityN(r.home):''}</div></div><div id="rs_${t}"></div><div class="hl" id="rh_${t}"></div>
      <div class="bt">${own>=.51?`<button data-acq="${t}">${LL('Take over','Satın al')} · ${fmtM(premium(r))}</button>${sell}`:`<button data-rb="${t}:.05">${LL('Buy 5%','%5 al')}</button><button data-rb="${t}:.1">${LL('Buy 10%','%10 al')}</button>${sell}`}</div></div>`;}).join('');
  if(S.acqB.length)h+=`<div class="ipo"><h3 style="margin:0;font-size:17px">${LL('Takeover badges','Satın alma rozetleri')}</h3><div class="stories">${S.acqB.map(b=>{const r=RIVM[b.slice(0,3)];return r?`<span class="chip">🏅 ${rivN(r)}</span>`:'';}).join('')}</div></div>`;
  return h;}
function rivUI(){rivAll().forEach(r=>{const t=r.t,e=$('rp_'+t);if(!e)return;const v=rivVal(r),own=S.rown[t]||0;e.textContent=LL('1% = ','%1 = ')+fmtM(v/100);$('rs_'+t).innerHTML=spark(S.hist[t]);
  if(own>0&&!S.rbas[t])S.rbas[t]=own*v;$('rh_'+t).innerHTML=own>0?plLine(S.rbas[t]/(own*100),v/100,own*v,own*v-S.rbas[t]).replace(/(Alış|Bought) /,'$1 %1 = '.replace('%1 = ',LANG==='tr'?'%1 = ':'1% = ')):LL('No stake yet','Henüz payın yok');
  document.querySelectorAll(`[data-rb^="${t}:"]`).forEach(b=>{const f=Math.min(+b.dataset.rb.split(':')[1],.51-own);b.disabled=f<=1e-9||S.money<f*v;});
  const s=document.querySelector(`[data-rs="${t}"]`);if(s)s.disabled=!(own>0);const a=document.querySelector(`[data-acq="${t}"]`);if(a){a.disabled=S.money<premium(r);a.textContent=LL('Take over','Satın al')+' · '+fmtM(premium(r));}});}
function rivClick(b){const d=b.dataset;
  if(d.rb){const [t,s]=d.rb.split(':'),r=RIVM[t],own=S.rown[t]||0,f=Math.min(+s,.51-own),c=f*rivVal(r);if(f<=1e-9||S.money<c)return true;S.money-=c;S.rbas[t]=(S.rbas[t]||0)+c;S.rown[t]=Math.round((own+f)*100)/100;sfx('buy');
    if(S.rown[t]>=.51){toast(LL('51% reached! You can take over ','%51 oldu! Artık satın alabilirsin: ')+rivN(r));renderList();}else{const o=b.closest('.stk').querySelector('.sct b');if(o)o.textContent=LANG==='tr'?'%'+Math.round(S.rown[t]*100):Math.round(S.rown[t]*100)+'%';rivUI();}save();return true;}
  if(d.rs){const t=d.rs,r=RIVM[t],own=S.rown[t]||0;if(own<=0)return true;const v=own*rivVal(r);S.money+=v;S.rown[t]=0;S.rbas[t]=0;sfx('buy');toast(LL('Stake sold: +','Pay satıldı: +')+fmtM(v));renderList();save();return true;}
  if(d.acq){const r=RIVM[d.acq],c=premium(r);if((S.rown[r.t]||0)<.51||S.money<c)return true;gApprove(LL('Take over ','Satın alma: ')+rivN(r),LL('The numbers work. Approved. Erol, no fireworks this time.','Rakamlar tutuyor, onaylıyorum. Erol, bu sefer havai fişek yok.'),()=>{const c2=premium(r);if((S.rown[r.t]||0)>=.51&&S.money>=c2)acquire(r,c2);});return true;}
  return false;}
function acquire(r,c){S.money-=c;albMs('acq');S.rown[r.t]=0;if(S.rbas)S.rbas[r.t]=0;S.acqC.push(r.t);const bk=r.t+(S.cn||0);if(!S.acqB.includes(bk))S.acqB.push(bk);
  S.offers.forEach(f=>{if(f.op&&!f.bid&&f.rv){f.rv=f.rv.filter(x=>x!==r.t);if(!f.rv.length)f.op=0;else f.ch=bidChance(f);}});
  sfx('fanfare');setExpr('xh',6000);drawnStage=-1;drawScene();camFocusX=1000+(S.acqC.length-1)*74+31;camFocusT=performance.now()+6000;camHold=0;camUpdate(true);
  modal(LL('Pumpz bought '+rivN(r)+'!','Pumpz, '+rivN(r)+"'yı satın aldı!"),'',LL('Welcome aboard','Aramıza hoş geldiniz'),'<div class="rl"><div>'+LL('Their factory joined our campus: +10% production in this country','Fabrikaları kampüsümüze katıldı: bu ülkede kalıcı +%10 üretim')+'</div><div>🏅 '+LL('Badge earned: '+rivN(r),'Rozet kazanıldı: '+rivN(r))+'</div><div>'+LL('They can no longer bid in tenders.','Artık ihalelere teklif veremezler.')+'</div>'+(S.emp[7]?'<div>'+LL('Begüm negotiated the takeover premium down by half.','Begüm satın alma primini yarıya indirdi.')+'</div>':'')+'<div>'+LL('Mr. Erol: "I always said we would merge. I just never said who would swallow whom."','Erol Bey: "Hep birleşeceğiz derdim. Kimin kimi yutacağını söylememiştim."')+'</div></div>');
  bSig='';renderList();updateUI();save();}
function offBld(){let w='';for(let i=0;i<3;i++)w+=winR(284+i*16,136,10,9);return `<g><rect x="278" y="124" width="56" height="46" fill="#e9d8b4"/><rect x="274" y="118" width="64" height="8" rx="2" fill="${SC.roof}"/>${w}<rect x="296" y="152" width="20" height="18" fill="#5a4a40"/><rect x="284" y="104" width="44" height="12" rx="3" fill="#fff" stroke="#1f6f6a" stroke-width="1.5"/><text x="306" y="113" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="8" fill="#1f6f6a">${LL('OFFICE','OFİS')}</text></g>`;}
function campus(){const A=S.acqC||[];return A.map((t,k)=>{const r=RIVM[t];if(!r)return '';const x=1000+k*74,nm=(LANG==='tr'?r.tr:r.n).split(' ')[0];let saw='';for(let j=0;j<6;j++)saw+=`l10 -10 v10 `;
  return `<g><rect x="${x}" y="128" width="62" height="42" fill="${SC.hall}"/><path d="M${x} 128 ${saw}h2 v2 H${x}z" fill="${SC.roof}"/><rect x="${x+46}" y="96" width="8" height="22" fill="#8a7a6a"/>
   <rect x="${x+5}" y="136" width="52" height="11" rx="2" fill="#fff" stroke="${r.col}" stroke-width="2"/><text x="${x+31}" y="144.5" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="7" fill="${r.col}">${LANG==='tr'?nm.toLocaleUpperCase('tr-TR'):nm.toUpperCase()}</text>
   <rect x="${x+22}" y="153" width="18" height="17" fill="#5a4a40"/><line x1="${x+4}" y1="128" x2="${x+4}" y2="104" stroke="#9aa3a0" stroke-width="1.5"/><path d="M${x+4} 104 h14 l-3 4 l3 4 h-14z" fill="#e0342b"/><text x="${x+10.5}" y="110.5" text-anchor="middle" font-size="4.5" font-weight="800" fill="#fff" font-family="Baloo 2">PZ</text></g>`;}).join('');}
Object.assign(TRD,{"Ms. Gülgün and I opened this dusty workshop together. We built one pump a week.":"Gülgün Hanım'la bu tozlu atölyeyi birlikte açtık. Haftada bir pompa yapıyorduk.","You built one, Erol. I did the books, the orders and the paint.":"Sen bir tane yaptın Erol. Defteri, siparişleri ve boyayı ben yaptım.",'The Real Boss':'Asıl Patron',"Team, a small announcement. I am the general manager.":"Ekip, küçük bir duyuru. Ben genel müdürüm.","And I am the owner. Good morning, everyone.":"Ben de şirketin sahibiyim. Günaydın herkese.","...Good morning, Ms. Gülgün. My love. Ms. Gülgün.":"...Günaydın Gülgün Hanım. Hayatım. Gülgün Hanım.","Ms. Gülgün is the boss? Since when?":"Gülgün Hanım mı patron? Ne zamandan beri?","Since day one, Rıza. Erol just has the bigger office.":"İlk günden beri Rıza. Erol'un sadece odası büyük.",'Fire safety hero':'Yangın güvenliği kahramanı','Deliver a fire tender during Fire Safety Week':'Yangından Korunma Haftası\'nda bir yangın ihalesi teslim et','World record':'Dünya rekoru',"Build the world's largest fire pump station":'Dünyanın en büyük yangın pompa istasyonunu kur','Max':'En fazla','Envelope opener':'Zarf açıcı','Win an open tender':'Bir açık ihale kazan','Merger':'Birleşme','Take over a rival pump company':'Bir rakip pompa firmasını satın al','Consolidator':'Sektörün toplayıcısı','Take over 5 rival pump companies':'5 rakip pompa firmasını satın al'});{const mb=document.querySelector('[data-m=max]');if(mb)mb.textContent=LL('Max','En fazla');}
/* ---------- Ms. Gülgün: owner of Pumpz ---------- */
const GULGUN=`<g class="bob"><rect x="-12" y="-30" width="9" height="28" rx="3" fill="#2b2b38"/><rect x="3" y="-30" width="9" height="28" rx="3" fill="#2b2b38"/>
<ellipse cx="-8" cy="-2" rx="8" ry="4" fill="#6b1f2a"/><ellipse cx="8" cy="-2" rx="8" ry="4" fill="#6b1f2a"/>
<ellipse cx="-25" cy="-54" rx="7" ry="17" fill="#1f6f6a" transform="rotate(10 -25 -54)"/><circle cx="-28" cy="-37" r="5.8" fill="#f3c7a6"/>
<ellipse cy="-54" rx="23" ry="27" fill="#1f6f6a"/><path d="M-9 -79 L9 -79 L0 -50Z" fill="#fff"/><path d="M-9 -79 L-2 -58 L-13 -64Z" fill="#17544f"/><path d="M9 -79 L2 -58 L13 -64Z" fill="#17544f"/>
<circle cx="0" cy="-42" r="1.8" fill="#0f3d39"/><circle cx="0" cy="-34" r="1.8" fill="#0f3d39"/><circle cx="-11" cy="-66" r="2.2" fill="#ffc23d"/>
<ellipse cx="25" cy="-58" rx="7" ry="16" fill="#1f6f6a" transform="rotate(-18 25 -58)"/><rect x="20" y="-62" width="17" height="21" rx="2" fill="#ffc23d" transform="rotate(-10 28 -52)"/><rect x="23" y="-58" width="10" height="2" fill="#fff" opacity=".7" transform="rotate(-10 28 -52)"/><circle cx="30" cy="-46" r="5.8" fill="#f3c7a6"/>
<rect x="-5" y="-82" width="10" height="7" fill="#f3c7a6"/>
<ellipse cy="-99" rx="25" ry="24" fill="#4a2e22"/><circle cy="-98" r="20" fill="#f3c7a6"/>
<path d="M-21 -103 q1 -21 21 -21 q20 0 21 21 q-8 -11 -23 -10 q-11 1 -19 10Z" fill="#4a2e22"/>
<circle cx="-20" cy="-92" r="1.9" fill="#fff"/><circle cx="20" cy="-92" r="1.9" fill="#fff"/>
<ellipse cx="-7.5" cy="-99" rx="2.3" ry="3" fill="#222"/><ellipse cx="7.5" cy="-99" rx="2.3" ry="3" fill="#222"/>
<circle cx="-7.5" cy="-99" r="6.3" fill="#fff" fill-opacity=".18" stroke="#3a2a20" stroke-width="1.8"/><circle cx="7.5" cy="-99" r="6.3" fill="#fff" fill-opacity=".18" stroke="#3a2a20" stroke-width="1.8"/><path d="M-1.2 -99 h2.4 M-13.8 -100 l-6 -2 M13.8 -100 l6 -2" stroke="#3a2a20" stroke-width="1.6"/>
<path d="M-12 -108 q4 -3 8 0 M4 -108 q4 -3 8 0" stroke="#4a2e22" stroke-width="2" fill="none" stroke-linecap="round"/>
<circle cx="-13" cy="-89" r="3.4" fill="#ff8a7a" opacity=".45"/><circle cx="13" cy="-89" r="3.4" fill="#ff8a7a" opacity=".45"/>
<path d="M-6 -87 q6 5 12 0" stroke="#b03a48" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
const gSvg=(w,h)=>`<svg viewBox="-50 -158 100 163" width="${w}" height="${h}">${GULGUN}</svg>`;
const GN=()=>LL('Ms. Gülgün','Gülgün Hanım');
/* approval card for big decisions */
let gmOk=null,gmNo=null;
function gApprove(title,line,ok){gmOk=ok;gmNo=null;$('gmFig').innerHTML=gSvg(96,156);$('gmT').textContent=title;$('gmP').textContent=GN()+': "'+line+'"';$('gmY').textContent=LL('Approve','Onayla');$('gmN').textContent=LL('Not now','Şimdi değil');$('gm').classList.add('on');sfx('pop');}
$('gmY').addEventListener('click',()=>{$('gm').classList.remove('on');const f=gmOk;gmOk=null;sfx('win',15);if(f)f();});
$('gmN').addEventListener('click',()=>{$('gm').classList.remove('on');gmOk=null;sfx('tap');const n=gmNo;gmNo=null;if(n)n();});
/* surprise visits */
const GVIS=[['Just passing by. Erol, why is your tie on backwards?','Yoldan geçiyordum. Erol, kravatın neden ters?'],['I brought pastries. And the quarterly report. Mostly the report.','Poğaça getirdim. Bir de çeyrek raporunu. Daha çok raporu.'],['The factory looks lovely. Someone has been tidying, and it was not Erol.','Fabrika pırıl pırıl. Biri toplamış, Erol değil belli.'],['Keep going, everyone. Erol, we will talk at dinner.','Devam edin arkadaşlar. Erol, akşam yemekte konuşuruz.']];
const GVER=[['Ms. Gülgün! I mean, my love... I mean, Ms. Gülgün! Welcome!','Gülgün Hanım! Yani hayatım... yani Gülgün Hanım! Hoş geldiniz!'],['Everyone look busy! The owner is here!','Herkes çalışıyormuş gibi yapsın! Patron geldi!'],['I was just about to call you, Ms. Gülgün. Very professionally.','Ben de tam sizi arayacaktım Gülgün Hanım. Çok profesyonelce.']];
let gvT=0;
let gvW=0;function gVisit(){const z=$('gvis');if(z.classList.contains('on'))return;$('gfig').innerHTML=gSvg(46,75);const l=GVIS[Math.random()*GVIS.length|0];$('gbub').textContent='';z.classList.add('on');z.dataset.r='';sfx('pop');setExpr('xs',7000);
  if(!$('bubble').classList.contains('on')){const e=GVER[Math.random()*GVER.length|0];say(LL(e[0],e[1]),'OK',null);}
  let k=0;clearInterval(gvW);gvW=setInterval(()=>{k++;if(z.dataset.r){clearInterval(gvW);return;}if($('bubble').classList.contains('on')&&k<30)return;clearInterval(gvW);$('gbub').textContent=LL(l[0],l[1]);setTimeout(()=>{if(!z.dataset.r)$('gbub').textContent=LL('(Tap me)','(Bana dokun)');},5000);},300);
  clearTimeout(gvT);gvT=setTimeout(()=>z.classList.remove('on'),25000);}
$('gvis').addEventListener('click',e=>{e.stopPropagation();const z=$('gvis');if(z.dataset.r)return;z.dataset.r='1';S.gvN=(S.gvN||0)+1;const k=Math.random()*3|0;let t;
  if(k===0){S.mor=Math.min(100,(S.mor||80)+15);morUI();t=LL('Team, well done. Morale +15.','Ekip, aferin size. Moral +15.');}
  else if(k===1){boost(2,30);t=LL('Production ×2 for 30 s. Show me what you can do.','30 saniye üretim ×2. Göreyim sizi.');}
  else{const g=Math.max(500,income()*90);gain(g);t=LL('A small bonus from the owner: +','Patrondan küçük bir prim: +')+fmtM(g);}
  $('gbub').textContent=t;sfx('win',[20,30,20]);setExpr('xh',4000);updateUI();save();clearTimeout(gvT);gvT=setTimeout(()=>z.classList.remove('on'),3500);});
/* quarterly targets */
const GQ={
 del:{m:()=>S.done||0,n:()=>3,en:n=>'Deliver '+n+' orders on time',tr:n=>n+' siparişi zamanında teslim et'},
 tnd:{m:()=>S.refs||0,n:()=>1+(stageIdx()>=3?1:0),en:n=>'Deliver '+n+' tender'+(n>1?'s':''),tr:n=>n+' ihale teslim et'},
 earn:{m:()=>S.life||0,n:()=>Math.max(5e3,income()*600),en:n=>'Earn '+fmtM(n),tr:n=>fmtM(n)+' kazan'},
 lv:{m:()=>S.lb||0,n:()=>stageIdx()>=2?50:20,en:n=>'Buy '+n+' department levels',tr:n=>n+' bölüm seviyesi al'},
 win:{m:()=>S.tWon||0,n:()=>1,en:()=>'Win an open tender',tr:()=>'Bir açık ihale kazan',ok:()=>stageIdx()>=1}};
const gqOn=()=>has('staff')&&stageIdx()>=1&&(S.done||0)>=1&&S.life>=stT(1)*30;
function gqNew(){const ks=Object.keys(GQ).filter(k=>(!GQ[k].ok||GQ[k].ok())&&k!==(S.gq&&S.gq.k));const k=ks[Math.random()*ks.length|0],q=GQ[k];S.gq={k,need:q.n(),base:q.m(),left:1200};S.gq1=1;gqSig='';}
function gqProg(){const g=S.gq;if(!g)return 0;return Math.max(0,GQ[g.k].m()-g.base);}
let gqSig='';
function gTick(dt){if(!gqOn())return;
  if(!S.gq){}
  else if(!S.gq.ok){S.gq.left-=dt;if(gqProg()>=S.gq.need){S.gq.ok=1;sfx('badge');toast(LL('Quarterly target met! Collect your bonus.','Çeyrek hedefi tuttu! Primini al.'));}
    else if(S.gq.left<=0){S.gq=null;S.gqWait=180;toast(LL(GN()+': "No worries. Next quarter."',GN()+': "Olsun. Bir sonraki çeyrek."'));}}
  if(!stOn&&!gameOn&&!$('modal').classList.contains('on')&&!$('bubble').classList.contains('on')&&!(S.order&&S.order.stage==='test')){S.gvT=(S.gvT==null?900+Math.random()*600:S.gvT)-dt;if(S.gvT<=0){if(!slotFree())S.gvT=20;else{S.gvT=1500+Math.random()*900;slotTake();gVisit();}}}
  gqUI();}
function gqUI(){const b=$('gqBox');if(!b)return;const g=S.gq;if(!g||!gqOn()){if(b.style.display!=='none')b.style.display='none';return;}b.style.display='';const q=GQ[g.k],p=Math.min(g.need,gqProg()),pc=Math.min(100,p/g.need*100);
  const sig=[g.k,g.need,Math.floor(pc),g.ok,Math.ceil(g.left/10),LANG].join('|');if(sig===gqSig)return;gqSig=sig;
  const txt=LL(q.en(g.need),q.tr(g.need)),pr=g.k==='earn'?fmtM(p)+' / '+fmtM(g.need):fmt(p)+' / '+fmt(g.need);
  b.innerHTML=`<div class="gqh">${gSvg(40,64)}<div><b>${LL("Ms. Gülgün's quarterly target","Gülgün Hanım'ın çeyrek hedefi")}</b><p>${txt}</p></div></div><div class="prog"><i style="width:${pc}%"></i></div><div class="plabel"><span>${pr}</span><span>${g.ok?'✓':mmss(g.left)}</span></div>`+(g.ok?`<button id="gqB">${LL('Collect bonus','Primi al')} · ${fmtM(gqRew())}</button>`:`<p class="note" style="text-align:left">${LL('No penalty if missed.','Tutmazsa ceza yok.')}</p>`);}
const gqRew=()=>Math.max(1000,income()*240);
$('gqBox').addEventListener('click',e=>{if(!e.target.closest('#gqB')||!S.gq||!S.gq.ok)return;const r=gqRew();gain(r);S.gqN=(S.gqN||0)+1;S.gq=null;S.gqWait=240;gqSig='';sfx('win',[30,50,30]);setExpr('xh',4000);
  const L=[['Well done. Erol, this is what a plan looks like.','Aferin. Erol, plan dediğin böyle olur.'],['Target met. The bonus is yours, not Erol\'s.','Hedef tuttu. Prim sizin, Erol\'un değil.'],['Good quarter. Let\'s make the next one even better.','İyi bir çeyrek. Sonrakini daha da iyi yapalım.']],l=L[Math.random()*L.length|0];
  gModal(LL('Quarterly bonus: +','Çeyrek primi: +')+fmtM(r),GN()+': "'+LL(l[0],l[1])+'"');updateUI();save();});
function gModal(t,p){modal(t,p,LL('Thank you','Teşekkürler'),null,'g');}
const GU='gulgun';
QUOTES.push(LL("Ms. Gülgün says I can't buy a jet. I said it's for pumps. She said no.","Gülgün Hanım jet alamazsın diyor. Pompalar için dedim. Yine hayır dedi."),LL('I am the general manager. Ms. Gülgün is the owner. At home, also Ms. Gülgün.','Ben genel müdürüm. Gülgün Hanım şirketin sahibi. Evde de Gülgün Hanım.'),LL('If Ms. Gülgün asks, this was all my idea. If it goes wrong, it was Rıza.','Gülgün Hanım sorarsa hepsi benim fikrimdi. Ters giderse Rıza\'nındı.'));
STAFF_EV.push([7,LL('Begüm: "Mr. Erol, did Ms. Gülgün approve this?" Mr. Erol: "...She will." Begüm found a refund clause anyway.','Begüm: "Erol Bey, bunu Gülgün Hanım onayladı mı?" Erol Bey: "...Onaylayacak." Begüm yine de bir iade maddesi buldu.'),'OK',()=>{const g=Math.max(300,income()*45);gain(g);return '+'+fmtM(g)}]);
/* ---------- R&D lab (Kaan) ---------- */
const RD={
 u:{n:['Production','Üretim'],ic:'⚙',col:'#e0342b',L:[
   ['New impeller design','Yeni çark tasarımı','Production +10%','Üretim +%10'],
   ['Efficient casting','Verimli döküm','Order materials −10%','Sipariş malzemeleri −%10'],
   ['Precision machining','Hassas işleme','Production +15%','Üretim +%15'],
   ['Robot assembly arm','Robot montaj kolu','Tap power ×2','Dokunuş gücü ×2'],
   ['Smart factory','Akıllı fabrika','Production +25%','Üretim +%25']]},
 i:{n:['Tenders','İhale'],ic:'📑',col:'#2b6cb0',L:[
   ['Bid writing course','Teklif hazırlama eğitimi','Technical score +3','Teknik puan +3'],
   ['UL/FM certificate file','UL/FM sertifika dosyası','Hospital and airport technical score +5','Hastane ve havalimanında teknik puan +5'],
   ['Reference catalogue','Referans kataloğu','Reference cards counted: 5 → 8','Sayılan referans kartı: 5 → 8'],
   ['Rival analysis',"Rakip analizi","See rivals' technical scores in open tenders",'Açık ihalede rakiplerin teknik puanı görünür'],
   ["Begüm's contract template","Begüm'ün sözleşme şablonu",'Tender revenue +10%','İhale geliri +%10']]},
 t:{n:['Testing','Test'],ic:'🧪',col:'#2f9e5b',L:[
   ['Quick-connect fittings','Hızlı bağlantı aparatı','Test time −25%','Test süresi −%25'],
   ['Digital flowmeter','Dijital debimetre','Tender deadlines +10%','İhale terminleri +%10'],
   ['Test automation','Test otomasyonu','Test time −50%','Test süresi −%50'],
   ['Redundancy expertise','Yedeklilik uzmanlığı','N+1 revenue bonus +40% → +55%','N+1 gelir bonusu +%40 → +%55'],
   ['Performance curve archive','Performans eğrisi arşivi','Technical score +3','Teknik puan +3']]}};
const RDC=[5e8,2e10,5e11,4e13,1.5e15],RDT=[180,360,600,900,1200],RDM={u:1,i:1.2,t:.9};
function rdH(b,j){return !!(S&&S.rd&&S.rd.d&&(S.rd.d[b]||0)>j);}
function rdProd(){return (rdH('u',0)?1.1:1)*(rdH('u',2)?1.15:1)*(rdH('u',4)?1.25:1);}
function rdInit(){if(!S.rd||!S.rd.d)S.rd={d:{u:0,i:0,t:0},cur:null};return S.rd;}
const rdCost=(b,j)=>RDC[j]*RDM[b];
const rdName=(b,j)=>LL(RD[b].L[j][0],RD[b].L[j][1]),rdEff=(b,j)=>LL(RD[b].L[j][2],RD[b].L[j][3]);
const mmS=s=>{s=Math.max(0,Math.ceil(s));const m=Math.floor(s/60);return m+(LANG==='tr'?' dk':' min')+(s%60?' '+s%60+(LANG==='tr'?' sn':' s'):'');};
function rdHtml(){if(!has('staff'))return '';let h=`<h3 class="sec">${LL('R&D lab','Ar-Ge laboratuvarı')} <small>${LL('Kaan · permanent research','Kaan · kalıcı araştırmalar')}</small></h3>`;
  if(!S.emp[4])return h+`<div class="item locked"><div class="badge" style="background:#7b3fa0">🧪</div><div><h3>${LL('R&D lab','Ar-Ge laboratuvarı')}</h3><p>${LL('Opens when you hire R&D Engineer Kaan.',"Ar-Ge Mühendisi Kaan'ı işe alınca açılır.")}</p></div><div></div></div>`;
  const R=rdInit();
  h+=`<div class="ipo rdcur"><div class="gqh">${face(EMPS[4].f,40)}<div><b id="rdT"></b><p id="rdP"></p></div></div><div class="prog" id="rdPB"><i id="rdBar"></i></div></div>`;
  h+=Object.keys(RD).map(b=>{const d=R.d[b]||0,br=RD[b],dots=br.L.map((_,j)=>`<i class="${j<d?'on':''}"></i>`).join('');
    if(d>=br.L.length)return `<div class="item rdb"><div class="badge" style="background:${br.col}">${br.ic}</div><div><h3>${LL(br.n[0],br.n[1])} · 5/5</h3><p>${LL('Branch complete','Dal tamamlandı')}</p><div class="rdd">${dots}</div></div><div class="hired">✓</div></div>`;
    return `<div class="item rdb"><div class="badge" style="background:${br.col}">${br.ic}</div><div><h3>${LL(br.n[0],br.n[1])} · ${d}/5</h3><p><b>${rdName(b,d)}</b>: ${rdEff(b,d)} · ${mmS(RDT[d])}</p><div class="rdd">${dots}</div></div><button data-rd="${b}">${fmtM(rdCost(b,d))}</button></div>`;}).join('');
  return h;}
function rdUI(){const R=S.rd;if(!R||!$('rdT'))return;const c=R.cur;
  if(c){const left=(c.end-Date.now())/1000,pc=Math.min(100,(1-left/c.dur)*100);$('rdT').textContent=LL('Researching: ','Araştırılıyor: ')+rdName(c.b,c.j);$('rdP').textContent=rdEff(c.b,c.j)+' · '+mmss(left);$('rdBar').style.width=pc+'%';$('rdPB').style.display='';}
  else{$('rdT').textContent=LL('Kaan is waiting for a new project','Kaan yeni bir araştırma bekliyor');$('rdP').textContent=LL('One research at a time. It keeps going while the app is closed.','Aynı anda bir araştırma yürür. Uygulama kapalıyken de devam eder.');$('rdPB').style.display='none';}
  document.querySelectorAll('[data-rd]').forEach(b=>{const k=b.dataset.rd,d=R.d[k]||0;b.disabled=!!c||S.money<rdCost(k,d);});}
function rdStart(b){const R=rdInit(),j=R.d[b]||0;if(R.cur||j>=5)return;const c=rdCost(b,j);if(S.money<c)return;S.money-=c;R.cur={b,j,dur:RDT[j],end:Date.now()+RDT[j]*1000};sfx('build',20);
  toast(LL('Kaan started: ','Kaan başladı: ')+rdName(b,j));kaanUI();renderList();updateUI();save();}
function rdTick(){const R=S.rd;if(!R||!R.cur)return;if(Date.now()<R.cur.end)return;const c=R.cur;R.d[c.b]=Math.max(R.d[c.b]||0,c.j+1);R.cur=null;sfx('badge',[20,40,20]);kaanUI();
  const KQ=[['It works! I only blew up one prototype.','Çalışıyor! Sadece bir prototipi patlattım.'],['Done. Mr. Erol wants to name it after himself.','Bitti. Erol Bey adını kendi koymak istiyor.'],['Finished ahead of schedule. Do not tell Ms. Gülgün, she will raise the target.','Plandan önce bitti. Gülgün Hanım\'a söylemeyin, hedefi yükseltir.']],q=KQ[Math.random()*KQ.length|0];
  modal(LL('Research complete!','Araştırma tamamlandı!'),'',LL('Great','Harika'),'<div class="rl"><div><b>'+rdName(c.b,c.j)+'</b></div><div>'+rdEff(c.b,c.j)+'</div><div>Kaan: "'+LL(q[0],q[1])+'"</div></div>','k');
  if(tab==='d')renderList();drawnStage=-1;updateUI();save();}
function kaanUI(){const z=$('kaan');if(!z)return;const c=S.rd&&S.rd.cur;if(!c||!S.emp[4]){z.classList.remove('on');return;}
  if(!$('kfig').innerHTML)$('kfig').innerHTML=face(EMPS[4].f,40)+'<svg viewBox="0 0 20 26" width="16" height="22" style="margin-left:-6px"><path d="M7 2 h6 v7 l6 13 a2 2 0 0 1 -2 3 h-14 a2 2 0 0 1 -2 -3 l6 -13z" fill="#fff" stroke="#3a2a20" stroke-width="1.4"/><path d="M4 17 h12 l2 5 h-16z" fill="#7fd6a1"/></svg>';
  z.classList.add('on');const left=(c.end-Date.now())/1000,pc=Math.round(Math.min(100,(1-left/c.dur)*100)),t=(LANG==='tr'?'%'+pc:pc+'%')+' · '+mmss(left);if($('kbub').textContent!==t)$('kbub').textContent=t;}
Object.assign(TRD,{'R&D lab':'Ar-Ge laboratuvarı'});
/* ---------- Offices: Purchasing (Hakan), Logistics (Zeynep), HR (Nermin) ---------- */
const OFF={
 hr:{n:['HR','İK'],who:['HR Manager Nermin','İK Müdürü Nermin'],nm:'Nermin',f:{s:'#e8b896',h:'#6b4a2b',t:'bun',g:1},c:2e5,col:'#7b3fa0',
   ok:()=>stageIdx()>=2,lock:['Opens at the Regional Plant stage','Bölge Fabrikası aşamasında açılır']},
 log:{n:['Logistics','Lojistik'],who:['Logistics Chief Zeynep','Lojistik Şefi Zeynep'],nm:'Zeynep',f:{s:'#f1c6a4',h:'#a0522d',t:'long'},c:1e6,col:'#2b6cb0',
   ok:()=>stageIdx()>=2&&(S.refs||0)>=1,lock:['Opens after your first tender delivery','İlk ihale tesliminden sonra açılır']},
 pur:{n:['Purchasing','Satınalma'],who:['Buyer Hakan','Satınalmacı Hakan'],nm:'Hakan',f:{s:'#d9a77f',h:'#2a1a10',t:'short'},c:1e7,col:'#d4a017',
   ok:()=>stageIdx()>=2,lock:['Opens at the Regional Plant stage','Bölge Fabrikası aşamasında açılır']}};
const OFFMAX=20;
function offLv(k){return (S.off&&S.off[k])||0;}
function offOn(k){return has('staff')&&OFF[k].ok()&&!chOn('nooff');}
const offCost=k=>OFF[k].c*1.25**offLv(k);
/* effects */
function matMul(tender){const p=(1-.015*offLv('pur'))*(chDone('nooff')?.9:1),lot=(S.lots||0)>0?.65:1,ctr=(S.ctrT||0)>0?.9:1,sp=tender?({fast:1.15,cheap:.9,risky:.85}[S.sup]||1):1;return p*lot*ctr*sp;}
function logWait(){return (1-.025*offLv('log'))*(1-.05*cLv('dep'))*(chOn('nodsl')?1.5:1)*(chDone('nodsl')?.85:1)*({fast:.7,cheap:1.3}[S.sup]||1);}
function logDl(){return 1+.01*offLv('log');}
function hrMor(){return (1-.03*offLv('hr'))*(1-.08*cLv('kan'));}
function hrSal(){return 1-.0125*offLv('hr');}
function hrHire(){return 1-.015*offLv('hr');}
const empCost=i=>EMPS[i].c*hrHire();
/* training (permanent) */
const TRNMAX=5;
function trnLv(i){return (S.trn&&S.trn[i])||0;}
function trnable(i){return ['tap','prod','price','order'].includes(EMPS[i].k);}
const trnCost=i=>EMPS[i].c*4*3**trnLv(i)*(1-.08*cLv('edu'));
function empV(i){const e=EMPS[i];return trnable(i)?1+(e.v-1)*(1+.1*trnLv(i)):e.v;}
/* UI */
function offHtml(){if(!has('staff'))return '';let h=`<h3 class="sec">${LL('Offices','Ofisler')} <small>${LL('levels reset abroad, training stays','seviyeler yurt dışında sıfırlanır, eğitimler kalır')}</small></h3>`;
  h+=['hr','log','pur'].map(k=>{const o=OFF[k],lv=offLv(k),on=offOn(k);
    if(!on)return `<div class="item locked"><div>${face(o.f,48)}</div><div><h3>${LL(o.n[0],o.n[1])} · ${LL(o.who[0],o.who[1])}</h3><p>${LL(o.lock[0],o.lock[1])}</p></div><div></div></div>`;
    let ex='';
    if(k==='hr')ex=`<p>${LL('Morale drops ','Moral ')}${LANG==='tr'?'%'+Math.round(offLv('hr')*3)+' daha yavaş düşer':Math.round(offLv('hr')*3)+'% slower'} · ${LL('Salaries −','Maaşlar −')}${LANG==='tr'?'%'+(lv*1.25).toFixed(1).replace('.0','').replace('.',','):(lv*1.25).toFixed(1).replace('.0','')+'%'} · ${LL('Hiring −','İşe alım −')}${LANG==='tr'?'%'+(lv*1.5).toFixed(1).replace('.0','').replace('.',','):(lv*1.5).toFixed(1).replace('.0','')+'%'}</p><p>${LL('Train your staff on their cards above: each ★ makes their bonus 10% stronger, forever.','Çalışanlarını yukarıdaki kartlarından eğit: her ★ etkilerini %10 güçlendirir, kalıcıdır.')}</p>`;
    if(k==='log'){const S2=[['bal','Balanced','Dengeli','Standard supplier','Standart tedarikçi'],['fast','Fast','Hızlı','Wait −30%, tender materials +15%','Bekleme −%30, ihale malzemesi +%15'],['cheap','Cheap','Ucuz','Wait +30%, tender materials −10%','Bekleme +%30, ihale malzemesi −%10'],['risky','Risky','Riskli','Tender materials −15%, sometimes stuck at customs','İhale malzemesi −%15, arada gümrükte takılır']],cur=S2.find(x=>x[0]===(S.sup||'bal'));
      ex=`<p>${LL('External supply wait −','Dış tedarik beklemesi −')}${LANG==='tr'?'%'+Math.round(lv*2.5):Math.round(lv*2.5)+'%'} · ${LL('Order deadlines +','Sipariş terminleri +')}${LANG==='tr'?'%'+lv:lv+'%'}</p><p><b>${LL('Supplier','Tedarikçi')}:</b> ${LL(cur[3],cur[4])}</p><div class="chips sup">${S2.map(x=>`<button class="chip${(S.sup||'bal')===x[0]?' on':''}" data-sup="${x[0]}">${LL(x[1],x[2])}</button>`).join('')}</div>`;}
    if(k==='pur')ex=`<p>${LL('Materials −','Malzemeler −')}${LANG==='tr'?'%'+(lv*1.5).toFixed(1).replace('.0','').replace('.',','):(lv*1.5).toFixed(1).replace('.0','')+'%'} · ${LL('Steel stock: ','Çelik stoku: ')}<b>${S.lots||0} ${LL('lots','parti')}</b> (${LL('−35% materials per order','sipariş başına −%35 malzeme')})${(S.ctrT||0)>0?' · '+LL('Fixed-price contract: ','Sabit fiyat sözleşmesi: ')+mmss(S.ctrT):''}</p>`;
    return `<div class="item offc"><div>${face(o.f,48)}</div><div><h3>${LL(o.n[0],o.n[1])} · ${LL('Lv ','Sv ')}${lv}</h3><p>${LL(o.who[0],o.who[1])}</p>${ex}</div>${lv>=OFFMAX?'<div class="hired">MAX</div>':`<button data-off="${k}">${fmtM(offCost(k))}</button>`}</div>`;}).join('');
  return h;}
function trnBtn(i){if(!offOn('hr')||!trnable(i))return `<div class="hired">${LL('Hired','İşe alındı')}</div>`;const l=trnLv(i);if(l>=TRNMAX)return `<div class="hired">${LL('Trained','Eğitimli')} ★${l}</div>`;
  return `<button data-trn="${i}">${LL('Train','Eğit')} ★${l+1}<br><small>${fmtM(trnCost(i))}</small></button>`;}
function offButtons(){document.querySelectorAll('[data-off]').forEach(b=>b.disabled=S.money<offCost(b.dataset.off));document.querySelectorAll('[data-trn]').forEach(b=>b.disabled=S.money<trnCost(+b.dataset.trn));}
function offClick(b){const d=b.dataset;
  if(d.off){const k=d.off,c=offCost(k);if(S.money<c||offLv(k)>=OFFMAX)return true;S.money-=c;if(!S.off)S.off={};S.off[k]=offLv(k)+1;sfx('buy');drawnStage=-1;drawScene();renderList();updateUI();save();return true;}
  if(d.trn!==undefined){const i=+d.trn,c=trnCost(i);if(S.money<c)return true;S.money-=c;if(!S.trn)S.trn={};S.trn[i]=trnLv(i)+1;sfx('win',15);toast(LL(EMPS[i].n+' trained: ★','Eğitim tamam: '+(TRD[EMPS[i].n]||EMPS[i].n)+' ★')+S.trn[i]);renderList();updateUI();save();return true;}
  if(d.sup){S.sup=d.sup;sfx('pop');bSig='';renderList();save();return true;}
  return false;}
/* decision moments */
function offCard(who,line,yesL,cost,fn){slotTake();const t=who+': "'+line+'"';sayC(t,[[yesL+(cost?' · '+fmtM(cost):''),()=>{if(cost&&S.money<cost){toast(LL('Not enough money','Para yetmiyor'));return null;}if(cost)S.money-=cost;fn();updateUI();save();return null;}],[LL('Not now','Şimdi değil'),()=>null,1]]);}
function offFree(){return !stOn&&!gameOn&&!$('modal').classList.contains('on')&&!$('bubble').classList.contains('on')&&!$('gm').classList.contains('on');}
function hakanSteel(){if(!offOn('pur')||(S.offCD||0)>0||!offFree()||!slotFree())return false;const c=Math.max(2000,income()*45);if(S.money<c)return false;S.offCD=600;
  offCard('Hakan',LL('Steel just got cheaper! Shall we stock up 3 lots? Each lot cuts one order\'s materials by 35%.','Çelik ucuzladı! 3 parti stok yapalım mı? Her parti bir siparişin malzemesini %35 düşürür.'),LL('Stock up','Stok yap'),c,()=>{S.lots=(S.lots||0)+3+cLv('dep');sfx('buy');toast(LL('Steel stock: ','Çelik stoku: ')+S.lots+LL(' lots',' parti'));});return true;}
function offTick(dt){if(!has('staff'))return;
  if(!S.offSeen)S.offSeen=[];['hr','log','pur'].forEach(k=>{if(offOn(k)&&!S.offSeen.includes(k)){S.offSeen.push(k);sfx('badge');toast(LL('New office: '+OFF[k].n[0]+' (Staff tab)','Yeni ofis: '+OFF[k].n[1]+' (Ekip sekmesi)'));if(tab==='e')renderList();}});
  if(S.offCD>0)S.offCD-=dt;if((S.ctrT||0)>0)S.ctrT=Math.max(0,S.ctrT-dt);
  if((S.offCD||0)>0||!offFree()||!slotFree())return;
  S.offR=(S.offR==null?300:S.offR)-dt;if(S.offR>0)return;S.offR=120+Math.random()*120;
  const opts=[];
  if(offOn('pur')&&!(S.ctrT>0))opts.push('ctr');
  if(offOn('pur')&&(S.lots||0)<3&&(S.lastSteel||0)<Date.now()-1800e3)opts.push('steel');
  if(offOn('hr')&&(S.mor||80)<70&&has('mor'))opts.push('mor');
  if(!opts.length)return;const k=opts[Math.random()*opts.length|0];
  if(k==='steel'){S.lastSteel=Date.now();hakanSteel();return;}
  S.offCD=600;
  if(k==='ctr'){const c=Math.max(3000,income()*60);offCard('Hakan',LL('A supplier offers a fixed-price deal for 20 minutes: materials −10% and no cost spikes.','Bir tedarikçi 20 dakikalık sabit fiyat teklif ediyor: malzemeler −%10 ve maliyet zamlarından etkilenmeyiz.'),LL('Sign','İmzala'),c,()=>{S.ctrT=1200;S.costMul=Math.min(1,S.costMul||1);sfx('win',15);});}
  else if(k==='mor'){const c=Math.max(1000,income()*30);offCard('Nermin',LL('The team looks tired. A team-building day? Morale +25.','Ekip yorgun görünüyor. Bir kaynaşma etkinliği yapalım mı? Moral +25.'),LL('Organize','Düzenle'),c,()=>{S.mor=Math.min(100,(S.mor||80)+25);morUI();sfx('win',15);});}}
function zeynepDelay(o){if(!offOn('log')||!o||o.strat!=='B'||o.wait<=0)return;const risky=S.sup==='risky';if(Math.random()>(risky?.3:.12))return;o.wait=Math.round(o.wait*1.5);
  setTimeout(()=>{if(S.order!==o||o.wait<=10||!offFree())return;const c=Math.max(1500,o.rev*.05);offCard('Zeynep',LL('The engine is stuck at customs! Express freight brings it in 10 s.','Motor gümrükte takıldı! Ekspres kargoyla 10 saniyede burada.'),LL('Express','Ekspres'),c,()=>{if(S.order===o){o.wait=Math.min(o.wait,10);sfx('ship');}});},4000);}
Object.assign(TRD,{'Offices':'Ofisler'});
/* ---------- Album + customer letters ---------- */
const LETTERS={
 hotel:{f:['Grand hotel chain, operations manager','Büyük otel zinciri, işletme müdürü'],t:["Your fire pumps arrived before the season opening. Our guests did not even notice them, and the best pump is the one nobody notices. We framed the signed photo Mr. Erol left at reception. We still do not know why he signed it.","Yangın pompalarınız sezon açılışından önce yetişti. Misafirlerimiz fark etmedi bile; en iyi pompa fark edilmeyen pompadır. Erol Bey'in bıraktığı imzalı fotoğrafı resepsiyona astık. Neden imzaladığını hâlâ bilmiyoruz."]},
 muni:{f:['Municipal water works','Belediye Fen İşleri Müdürlüğü'],t:["The wells run like clockwork. The mayor cut the ribbon, drank a glass of water, then asked for another. Thank you, Pumpz.","Kuyular tıkır tıkır çalışıyor. Başkanımız kurdeleyi kesti, bir bardak su içti, sonra bir bardak daha istedi. Teşekkürler Pumpz."]},
 hosp:{f:['Hospital chief physician','Hastane Başhekimliği'],t:["Your UL and FM documents were so tidy that the inspector cried. Out of joy, we believe. Our patients are safe.","UL ve FM belgeleriniz o kadar düzenliydi ki denetçi ağladı. Mutluluktan, sanırız. Hastalarımız güvende."]},
 dc:{f:['Cloud campus, facility manager','Bulut kampüsü, tesis müdürü'],t:["The servers stay cool around the clock. We tested N+1 by switching a pump off and nobody noticed. We are keeping this letter in the cloud.","Sunucular 7/24 serin. N+1'i test etmek için bir pompayı kapattık, kimse fark etmedi. Bu mektubu da bulutta saklıyoruz."]},
 air:{f:['Airport operations','Havalimanı işletmesi'],t:["The terminal fire system passed acceptance on the first try. Our pilots saluted the Pumpz truck on the runway. Please do not drive onto the runway again.","Terminal yangın sistemi kabulden tek seferde geçti. Pilotlarımız pistte Pumpz kamyonunu görünce selam verdi. Lütfen bir daha piste girmeyin."]}};
const LGEN=[
 {f:['A happy customer','Memnun bir müşteri'],t:["Your pump is so quiet I had to put my ear against it to check it was running. It was.","Pompanız o kadar sessiz ki çalışıyor mu diye kulağımı dayadım. Çalışıyormuş."]},
 {f:['Building manager','Site yöneticisi'],t:["Thanks to your booster set, Mr. Nuri on the 14th floor can finally take a shower. Thank you from the whole building. Mr. Nuri says thanks separately.","Hidroforunuz sayesinde 14. kattaki Nuri Bey sonunda duş alabiliyor. Bütün apartman adına teşekkürler. Nuri Bey ayrıca teşekkür ediyor."]},
 {f:['Site supervisor','Şantiye şefi'],t:["The tea Foreman Rıza brought to the installation was as good as the pumps.","Montaja Rıza Usta'nın getirdiği çay da en az pompalar kadar iyiydi."]},
 {f:['Mechanical engineer','Makine mühendisi'],t:["Your performance curve matched the catalogue exactly. A first in my career. I framed it.","Performans eğriniz kataloğa birebir uydu. Meslek hayatımda ilk kez oluyor, çerçeveletip astım."]},
 {f:['School principal','Okul müdürü'],t:["During our fire drill your pumps kicked in and the students applauded. Mr. Erol applauded too, thank you.","Yangın tatbikatında pompalarınız devreye girdi, öğrenciler alkışladı. Erol Bey de alkışladı, sağ olsun."]},
 {f:['A farmer','Bir çiftçi'],t:["The irrigation pump turned the field green. This year the tomatoes are redder than Mr. Erol's tie.","Sulama pompası tarlayı yeşertti. Domatesler bu yıl Erol Bey'in kravatından bile kırmızı."]}];
const today=()=>{const d=new Date();return String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+d.getFullYear();};
function albInit(){if(!S.alb)S.alb=[];return S.alb;}
function albTender(o){{const e=evNow();if(e&&e.k==='fsw'&&['hotel','hosp','air','sky','mall','ref'].includes(o.tt||'hotel'))S.fswD=1;}const A=albInit(),tt=o.tt||'hotel',e={k:'t',tt,city:o.city,cn:S.cn||0,c:o.c,d:today()};
  if(!S.letTT)S.letTT=[];let L=null;
  if(!S.letTT.includes(tt)&&LETTERS[tt]){S.letTT.push(tt);L='t:'+tt;}else{S.letN=(S.letN||0)+1;if(S.letN>=3){S.letN=0;L='g:'+(Math.random()*LGEN.length|0);}}
  e.lt=L;A.push(e);const ix=A.length-1;if(L)setTimeout(()=>envShow(ix),3500);}
function albMs(m){const A=albInit();if(A.some(e=>e.m===m))return;A.push({k:'m',m,cn:S.cn||0,d:today()});}
function letOf(e){if(!e||!e.lt)return null;const [k,v]=e.lt.split(':');return k==='t'?LETTERS[v]:LGEN[+v];}
let envI=-1,envT=0;
function envShow(i){envI=i;const z=$('env');z.classList.add('on');sfx('pop');clearTimeout(envT);envT=setTimeout(()=>z.classList.remove('on'),60000);}
function letOpen(i){const e=S.alb[i],l=letOf(e);if(!l)return;const body=`<div class="letter"><p>${LL('Dear Pumpz Inc.,','Sayın Pumpz A.Ş.,')}</p><p>${LL(l.t[0],l.t[1])}</p><p class="ls">— ${LL(l.f[0],l.f[1])}${e.city!=null?', '+cityN(e.city):''}</p></div>`;
  e.rd=1;modal(LL('A letter for you','Size bir mektup var'),'',LL('Keep it in the album','Albüme kaldır'),body,'l');sfx('pop');save();}
$('env').addEventListener('click',e=>{e.stopPropagation();$('env').classList.remove('on');if(envI>=0)letOpen(envI);});
const ENVSVG='<g transform="translate(0 -72)"><rect x="-42" y="-30" width="84" height="58" rx="5" fill="#fffaf0" stroke="#c9a36a" stroke-width="3"/><path d="M-42 -28 L0 4 L42 -28" stroke="#c9a36a" stroke-width="3" fill="none"/><circle cy="4" r="8" fill="#e0342b"/><text y="8" text-anchor="middle" font-size="9" font-weight="800" fill="#fff" font-family="Baloo 2">PZ</text></g>';
/* polaroid drawings */
function albShape(tt){return ({
 hotel:'<rect x="30" y="20" width="26" height="44" fill="#c9503a"/>'+[0,1,2,3,4].map(r=>[0,1,2].map(q=>`<rect x="${33+q*8}" y="${24+r*8}" width="4" height="4" fill="#ffe7a3"/>`).join('')).join(''),
 hosp:'<rect x="24" y="32" width="38" height="32" fill="#fff" stroke="#c9c2b8"/><rect x="38" y="22" width="10" height="11" fill="#fff" stroke="#c9c2b8"/><path d="M41 24 h4 v3 h3 v4 h-3 v3 h-4 v-3 h-3 v-4 h3z" fill="#e0342b"/>'+[0,1].map(r=>[0,1,2,3].map(q=>`<rect x="${27+q*9}" y="${38+r*10}" width="5" height="5" fill="#9fd3f0"/>`).join('')).join(''),
 muni:'<path d="M34 64 L37 36 M52 64 L49 36 M35 52 h16" stroke="#6b7c80" stroke-width="2.4" fill="none"/><path d="M29 36 q0 -16 14 -16 q14 0 14 16z" fill="#2b6cb0"/><rect x="29" y="34" width="28" height="4" fill="#1f4f80"/>',
 dc:'<rect x="20" y="40" width="46" height="24" fill="#2f4a6e"/>'+[0,1,2,3,4].map(q=>`<rect x="${24+q*8}" y="46" width="5" height="3" fill="#7fe0ff"/>`).join('')+'<path d="M28 40 q3 -10 0 -18 h10 q-3 8 0 18z M48 40 q3 -10 0 -18 h10 q-3 8 0 18z" fill="#9fb3c4"/>',
 air:'<rect x="40" y="22" width="6" height="42" fill="#9aa3a0"/><path d="M33 22 h20 l-4 -9 h-12z" fill="#6b7c80"/><rect x="35" y="15" width="16" height="4" fill="#9fd3f0"/><path d="M14 30 l18 4 l6 -3 l2 2 l-5 4 l4 6 h-3 l-6 -4 l-14 -2z" fill="#fff"/>'})[tt]||(typeof ALBX!=='undefined'&&ALBX[tt])||'';}
const ALBSKY={hotel:'#bfe3f2',muni:'#d8eef0',hosp:'#e6f3ff',dc:'#d9e3f0',air:'#cfe8f7'};
const MSI={ipo:'🔔',acq:'🤝'};
function albTitle(e){if(e.k==='t')return (LANG==='tr'&&TRD[e.c])||e.c||'';const m=e.m;if(m.startsWith('st')){const n=STAGES[+m.slice(2)][1];return LANG==='tr'?(TRD[n]||n):n;}if(m==='ipo')return LL('Ringing the bell','Gong çaldık');if(m==='mega')return LL('World record station','Dünya rekoru istasyon');if(m.startsWith('leg'))return LL('Legend ','Efsane ')+legStars(+m.slice(3));if(m==='boss')return LL('The key is handed over','Anahtar teslim');if(m==='cert')return LL('UL/FM certified','UL/FM sertifikası');if(m.startsWith('ch_')){const c=CHL[m.slice(3)];return c?LL(c.n[0],c.n[1])+' ✓':'';}if(m.startsWith('acq'))return LL('First takeover','İlk satın alma');if(m.startsWith('ab'))return LL('New country: ','Yeni ülke: ')+ctryN(+m.slice(2));return '';}
function polaroid(e,i){const er=erol().replace(/class="(bob|wave)"/g,'');let ph;
  if(e.k==='t')ph=`<rect x="6" y="6" width="88" height="70" fill="${ALBSKY[e.tt]||'#bfe3f2'}"/><rect x="6" y="62" width="88" height="14" fill="${PAL[(e.cn||0)%3].ground}"/>${albShape(e.tt)}<g transform="translate(8 70) scale(.17)">${PUMP}</g><g transform="translate(80 74) scale(.26)">${er}</g>`;
  else{const ic=e.m.startsWith('st')?'🏭':e.m.startsWith('ab')?'✈️':MSI[e.m.replace(/[0-9A-Z]+$/,'')]||'⭐';ph=`<rect x="6" y="6" width="88" height="70" fill="#ffe7a3"/><text x="38" y="52" text-anchor="middle" font-size="34">${ic}</text><g transform="translate(76 74) scale(.26)">${er}</g>`;}
  const t=albTitle(e),t1=t.length>24?t.slice(0,23)+'…':t,sub=(e.city!=null?cityN(e.city)+' · ':'')+e.d,rot=((i*37)%7-3)*.9,unread=e.lt&&!e.rd;
  return `<button class="pol" data-alb="${i}" style="transform:rotate(${rot}deg)"><svg viewBox="0 0 100 118"><rect width="100" height="118" rx="3" fill="#fff"/>${ph}<text x="50" y="92" text-anchor="middle" font-size="8" font-weight="800" fill="#3a2a20" font-family="Nunito">${t1.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</text><text x="50" y="104" text-anchor="middle" font-size="7" fill="#7d6352" font-family="Nunito" font-style="italic">${sub}</text></svg>${e.lt?`<span class="lt${unread?' new':''}">✉</span>`:''}</button>`;}
function albHtml(){const A=albInit();if(!A.length)return `<div class="ipo"><h3 style="margin:0;font-size:17px">${LL('Album','Albüm')}</h3><p>${LL('Deliver your first tender and its photo will appear here.','İlk ihaleni teslim et, fotoğrafı buraya gelecek.')}</p></div>`;
  const nl=A.filter(e=>e.lt).length,idx=A.map((_,i)=>i).reverse().slice(0,30);
  return `<div class="ipo"><h3 style="margin:0;font-size:17px">${LL('Album','Albüm')} <small style="font-weight:400;color:var(--mute);font-size:13px">${A.length} ${LL('photos','fotoğraf')} · ${nl} ${LL('letters','mektup')}</small></h3><div class="pgrid">${idx.map(i=>polaroid(A[i],i)).join('')}</div>${A.length>30?`<p class="note">${LL('Showing the latest 30.','Son 30 fotoğraf gösteriliyor.')}</p>`:''}</div>`;}
function wallPic(W,Hh){if(!(S.alb||[]).some(e=>e.tt==='hotel'))return '';const y=170-Hh+28,x=24;return `<g><rect x="${x}" y="${y}" width="18" height="14" rx="1" fill="#7b4a2a"/><rect x="${x+2}" y="${y+2}" width="14" height="10" fill="#bfe3f2"/><rect x="${x+7}" y="${y+4}" width="5" height="8" fill="#c9503a"/></g>`;}
/* ---------- Golden pump, active skills, factory cat ---------- */
function boostUp(x,sec){if(S.bt>0&&S.bx>x){S.bt=Math.max(S.bt,sec);return;}boost(x,sec);}
const GPUMP=PUMP.replace(/fill="#[0-9a-fA-F]{3,6}"/g,'fill="#ffc23d"').replace(/stroke="#[0-9a-fA-F]{3,6}"/g,'stroke="#b8860b"');
const freeScene=()=>!stOn&&!epSc&&!mq.length&&!$('story').classList.contains('on')&&!gameOn&&!giftOn&&!hoOn&&!$('modal').classList.contains('on')&&!$('gm').classList.contains('on');
let gpWait=200+Math.random()*100,gpT=0;
function gpTick(dt){if(!S.optGp||stageIdx()<1||(S.done||0)<3)return;const z=$('gp');if(z.classList.contains('on'))return;gpWait-=dt;if(gpWait>0||document.hidden)return;if(!slotFree()){gpWait=20;return;}slotTake();gpWait=180+Math.random()*120;
  z.classList.remove('on');void z.offsetWidth;z.style.top=(18+Math.random()*30)+'%';z.classList.add('on');sfx('pop');clearTimeout(gpT);gpT=setTimeout(()=>z.classList.remove('on'),12000);}
$('gp').addEventListener('click',e=>{e.stopPropagation();const z=$('gp');if(!z.classList.contains('on'))return;z.classList.remove('on');clearTimeout(gpT);S.gpN=(S.gpN||0)+1;
  const r=$('scene').getBoundingClientRect(),xp=(e.clientX-r.left)/r.width*100,yp=(e.clientY-r.top)/r.height*100;let k=Math.random()*4|0,t;
  if(k===2&&!(S.rd&&S.rd.cur))k=1;if(k===3&&!ordBusy())k=0;
  if(k===0){boostUp(7,30);t=LL('Golden pump! Production ×7 for 30 s','Altın pompa! 30 sn üretim ×7');}
  else if(k===1){const g=Math.max(500,income()*120);gain(g);t=LL('Golden pump! +','Altın pompa! +')+fmtM(g);}
  else if(k===2){S.rd.cur.end-=120000;t=LL('Golden pump! R&D 2 min faster','Altın pompa! Ar-Ge 2 dk hızlandı');}
  else{const o=S.order,w=Math.min(o.need-o.done,Math.max(rate(),1)*90);o.done+=w;t=LL('Golden pump! +','Altın pompa! +')+fmt(w)+LL(' work on the order',' iş siparişe');}
  floatText('✨',xp,yp);toast(t);sfx('win',[20,40,20]);setExpr('xh',3000);updateUI();save();});
/* active skills */
const SKILLS=[{e:0,k:'r',cd:600,n:['Speed up','Hızlandır'],d:['×3 production for 30 s','30 sn üretim ×3']},
 {e:1,k:'s',cd:900,n:['Instant test','Anında test'],d:['Finishes the acceptance test','Kabul testini hemen bitirir']},
 {e:2,k:'b',cd:900,n:['Campaign','Kampanya'],d:['Sale price ×2 for 60 s','60 sn satış fiyatı ×2']}];
const skLeft=k=>Math.max(0,(((S.sk||{})[k])||0)-Date.now())/1000;
function skCan(s){if(!S.emp[s.e]||skLeft(s.k)>0)return false;if(s.k==='s'){const o=S.order;return !!(o&&o.kind==='hotel'&&(o.stage==='test'||testReady()));}return true;}
let skSig='';
function skUI(){const box=$('skills');if(!box)return;const L=SKILLS.filter(s=>S.emp[s.e]);if(!L.length||!has('staff')||stageIdx()<1){box.style.display='none';return;}box.style.display='';
  const sig=L.map(s=>s.k).join('')+LANG;if(sig!==skSig){skSig=sig;box.innerHTML=L.map(s=>`<button class="sk" data-sk="${s.k}" aria-label="${LL(s.n[0],s.n[1])}"><span class="skr" id="skr_${s.k}">${face(EMPS[s.e].f,34)}</span><b>${LL(s.n[0],s.n[1])}</b><small id="skt_${s.k}"></small></button>`).join('');}
  L.forEach(s=>{const b=box.querySelector(`[data-sk="${s.k}"]`);if(!b)return;const left=skLeft(s.k),pc=left>0?(1-left/s.cd)*100:100;const ok=skCan(s);$('skr_'+s.k).style.background=left<=0&&!ok?'var(--line)':`conic-gradient(#2f9e5b ${pc}%, var(--line) 0)`;
    const t=left>0?mmss(left):s.k==='s'&&!skCan(s)?LL('no test','test yok'):LL('ready','hazır');if($('skt_'+s.k).textContent!==t)$('skt_'+s.k).textContent=t;b.disabled=!skCan(s);b.classList.toggle('rdy',skCan(s));});}
function skUse(k){const s=SKILLS.find(x=>x.k===k);if(!s||!skCan(s))return;if(!S.sk)S.sk={};S.sk[k]=Date.now()+s.cd*1000;
  if(k==='r'){boostUp(3,30);rizaShow(LL('Full speed, boys!','Hadi gençler, tam gaz!'),2600);}
  else if(k==='s'){const o=S.order;if(o.stage!=='test'){o.stage='test';o.td=testDur();}o.test=0.05;sfx('pop');}
  else if(k==='b'){S.campT=60;toast(LL('Burak: "Campaign! Prices ×2 for 60 s"','Burak: "Kampanya! 60 sn fiyatlar ×2"'));}
  sfx('win',15);updateUI();save();}
$('skills').addEventListener('click',e=>{const b=e.target.closest('[data-sk]');if(b&&!b.disabled)skUse(b.dataset.sk);});
/* factory cat Çark */
const CATSVG=`<svg viewBox="0 0 46 34" width="38" height="28"><path d="M38 20 q8 -2 6 -12" stroke="#e08a3a" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="24" cy="22" rx="15" ry="9" fill="#f0a04b"/><path d="M14 18 l4 -1 M20 15 l2 3 M27 15 l-1 3" stroke="#c46a1f" stroke-width="2" stroke-linecap="round"/><rect x="12" y="27" width="4" height="6" rx="2" fill="#f0a04b"/><rect x="30" y="27" width="4" height="6" rx="2" fill="#f0a04b"/><circle cx="10" cy="15" r="8" fill="#f0a04b"/><path d="M4 10 l1 -8 l5 5z M12 7 l5 -5 l1 8z" fill="#f0a04b"/><path d="M5 9 l1 -4 l3 3z" fill="#ffb3a7"/><g class="ceye"><circle cx="7.5" cy="14" r="1.4" fill="#222"/><circle cx="12.5" cy="14" r="1.4" fill="#222"/></g><path class="csl" d="M6 14 h3 M11 14 h3" stroke="#222" stroke-width="1.3"/><path d="M9 17 l1 1 l1 -1" stroke="#7a3b1e" stroke-width="1" fill="none"/></svg>`;
let catT=0,catCD=0;
function catInit(){const c=$('cat');if(!c||c.dataset.i)return;c.dataset.i=1;c.innerHTML=CATSVG+'<span class="czz">z</span>';c.style.left='30%';catMove();}
function catMove(){const c=$('cat');if(!c)return;clearTimeout(catT);if(!catOn()){c.classList.remove('on');catT=setTimeout(catMove,5000);return;}c.classList.add('on');
  const r=Math.random();c.classList.remove('sleep');
  if(r<.3){c.classList.add('sleep');catT=setTimeout(catMove,9000+Math.random()*9000);return;}
  const cur=parseFloat(c.style.left)||30,nx=Math.max(4,Math.min(86,cur+(Math.random()-.5)*50));c.classList.toggle('flip',nx>cur);c.style.left=nx+'%';catT=setTimeout(catMove,5000+Math.random()*5000);}
$('cat').addEventListener('click',e=>{e.stopPropagation();const c=$('cat');c.classList.remove('sleep');c.classList.add('purr');setTimeout(()=>c.classList.remove('purr'),900);sfx('pop');S.catN=(S.catN||0)+1;
  const r=$('scene').getBoundingClientRect(),xp=(e.clientX-r.left)/r.width*100,yp=(e.clientY-r.top)/r.height*100;floatText(LL('Purr ♥','Mırr ♥'),xp-4,yp-8);
  if(Date.now()>catCD&&Math.random()<.35){catCD=Date.now()+120000;const k=Math.random()*3|0;let t;
    if(k===0){const g=Math.max(200,income()*20);gain(g);t=LL('Çark found a coin under the machine: +','Çark makinenin altından para buldu: +')+fmtM(g);}
    else if(k===1){boostUp(2,15);t=LL('Çark is happy: production ×2 for 15 s','Çark mutlu: 15 sn üretim ×2');}
    else{if(has('mor'))S.mor=Math.min(100,(S.mor||80)+5);t=LL('The team loves Çark: morale +5','Ekip Çark\'a bayılıyor: moral +5');}
    setTimeout(()=>toast(t),300);updateUI();}
  if(S.catN===3&&!$('bubble').classList.contains('on'))say(LL('Çark is not a cat. He is our quality control manager.','Çark kedi değil. Kalite kontrol sorumlumuz.'),'OK',null);save();});
QUOTES.push(LL('Çark slept on the invoice again. Approved, I guess.','Çark yine faturanın üstünde uyudu. Onaylandı sayıyorum.'));
$('gp').innerHTML='<svg viewBox="-6 -94 104 96" width="52" height="48">'+GPUMP+'</svg>';setTimeout(catInit,1500);
/* ---------- Tur B: Selin's quiz, new tender types, UL/FM certification ---------- */
const QZ=[
 ['Which standard covers stationary fire pump installation?','Sabit yangın pompası kurulumunu hangi standart düzenler?',[['NFPA 20','NFPA 20'],['NFPA 72','NFPA 72'],['NFPA 101','NFPA 101']],['NFPA 20 is the fire pump standard. NFPA 72 is fire alarms.','NFPA 20 yangın pompası standardıdır. NFPA 72 yangın alarmıdır.']],
 ['What does NFPA 25 cover?','NFPA 25 neyi kapsar?',[['Inspection, testing and maintenance of water-based fire systems','Su bazlı yangın sistemlerinin muayene, test ve bakımı'],['Pump manufacturing','Pompa üretimi'],['Fire alarms','Yangın alarmı']],['NFPA 25 is about keeping installed systems working.','NFPA 25, kurulu sistemlerin çalışır kalmasıyla ilgilidir.']],
 ['What does the jockey pump do?','Jokey pompanın görevi nedir?',[['Keeps system pressure up and covers small leaks','Sistem basıncını korur, küçük kaçakları karşılar'],['Delivers the main flow during a fire','Yangında ana debiyi verir'],['Cools the diesel engine','Dizel motoru soğutur']],['The jockey keeps the pressure up so the main pump does not start for small leaks.','Jokey basıncı tutar; ana pompa küçük kaçaklar için boşuna çalışmaz.']],
 ['Compared to the main pump, when does the jockey start?','Jokey pompa ana pompaya göre hangi basınçta devreye girer?',[['At a higher pressure, before the main pump','Daha yüksek basınçta, ana pompadan önce'],['At a lower pressure','Daha düşük basınçta'],['At the same pressure','Aynı basınçta']],['The jockey starts first; the main pump only starts if pressure keeps falling.','Önce jokey devreye girer; basınç düşmeye devam ederse ana pompa çalışır.']],
 ['At 150% of rated flow, pressure must be at least what % of rated pressure?','%150 anma debisinde basınç, anma basıncının en az yüzde kaçı olmalı?',[['65%','%65'],['40%','%40'],['100%','%100']],['NFPA 20: at least 65% of rated pressure at 150% flow.','NFPA 20: %150 debide en az anma basıncının %65\'i.']],
 ['Shutoff (churn) pressure may be at most what % of rated pressure?','Kapalı vana (churn) basıncı, anma basıncının en fazla yüzde kaçı olabilir?',[['140%','%140'],['200%','%200'],['110%','%110']],['Churn pressure is limited to 140% of rated pressure.','Kapalı vana basıncı anma basıncının %140\'ı ile sınırlıdır.']],
 ['What do rated flow and rated pressure describe?','Anma debisi ve anma basıncı neyi ifade eder?',[['The duty point guaranteed on the nameplate','Etikette garanti edilen çalışma noktasını'],['The maximum flow','Maksimum debiyi'],['The shutoff pressure','Kapalı vana basıncını']],['The rated point is the pump\'s guaranteed duty.','Anma noktası pompanın garanti ettiği çalışma noktasıdır.']],
 ['Why use a diesel fire pump?','Dizel yangın pompası neden kullanılır?',[['It runs even when the power is cut','Elektrik kesilse de çalışabilmek için'],['It is quieter','Daha sessiz olduğu için'],['It is cheaper','Daha ucuz olduğu için']],['Fires often cut the power; the diesel keeps going.','Yangında elektrik sık kesilir; dizel çalışmaya devam eder.']],
 ['When does the controller start the pump automatically?','Kontrol panosu pompayı otomatik olarak ne zaman çalıştırır?',[['When system pressure drops below the set point','Sistem basıncı ayar değerinin altına düşünce'],['Every hour','Her saat başı'],['Only by hand','Sadece elle']],['A pressure switch or transducer starts the pump.','Basınç şalteri ya da sensörü pompayı başlatır.']],
 ['Under NFPA 25, how often is a diesel fire pump run for testing?','NFPA 25\'e göre dizel yangın pompası ne sıklıkla çalıştırılarak test edilir?',[['Weekly','Haftalık'],['Yearly','Yıllık'],['Never','Hiç']],['Diesel fire pumps get a weekly no-flow run.','Dizel yangın pompaları her hafta debisiz çalıştırılır.']],
 ['Which points are measured in the annual flow test?','Yıllık debi testinde hangi noktalar ölçülür?',[['Shutoff, 100% and 150% flow','Kapalı vana, %100 ve %150 debi'],['Only 100%','Sadece %100'],['50% and 200%','%50 ve %200']],['Three points: churn, rated and 150%.','Üç nokta: kapalı vana, anma ve %150.']],
 ['What does the relief valve do?','Emniyet (relief) ventilinin görevi nedir?',[['Releases excess pressure','Aşırı basıncı tahliye eder'],['Increases flow','Debiyi artırır'],['Stops the motor','Motoru durdurur']],['It protects the system from overpressure.','Sistemi aşırı basınçtan korur.']],
 ['What does NPSH stand for?','NPSH neyin kısaltmasıdır?',[['Net Positive Suction Head','Net Positive Suction Head (net pozitif emme yüksekliği)'],['Nominal Pump Speed Head','Nominal Pump Speed Head'],['Net Pressure Supply Height','Net Pressure Supply Height']],['NPSH is about the suction side.','NPSH emme tarafıyla ilgilidir.']],
 ['What is needed to avoid cavitation?','Kavitasyonu önlemek için ne gerekir?',[['Available NPSH (NPSHa) greater than required (NPSHr)','Mevcut NPSH (NPSHa) gereken NPSH\'tan (NPSHr) büyük olmalı'],['NPSHa smaller than NPSHr','NPSHa, NPSHr\'den küçük olmalı'],['Both equal','İkisi eşit olmalı']],['Keep a margin: NPSHa must exceed NPSHr.','Pay bırakın: NPSHa, NPSHr\'yi aşmalı.']],
 ['Which is a sign of cavitation?','Kavitasyonun belirtisi hangisidir?',[['Gravel noise, vibration, impeller wear','Çakıl sesi, titreşim, çark aşınması'],['The motor cools down','Motorun soğuması'],['Flow goes up','Debinin artması']],['Collapsing bubbles sound like gravel and eat the impeller.','Patlayan kabarcıklar çakıl gibi ses çıkarır ve çarkı aşındırır.']],
 ['On a centrifugal pump, as flow rises, pressure…','Santrifüj pompada debi arttıkça basınç ne olur?',[['Falls','Düşer'],['Rises','Artar'],['Stays the same','Sabit kalır']],['The curve slopes down from shutoff.','Eğri kapalı vanadan itibaren aşağı iner.']],
 ['Two pumps in parallel…','İki pompa paralel çalışınca ne olur?',[['Flow adds up, pressure stays about the same','Debi artar, basınç yaklaşık aynı kalır'],['Pressure doubles','Basınç ikiye katlanır'],['Flow drops','Debi azalır']],['Parallel adds flow; series adds pressure.','Paralel debiyi, seri basıncı toplar.']],
 ['Two pumps in series…','İki pompa seri çalışınca ne olur?',[['Pressures add up','Basınçlar toplanır'],['Flows add up','Debiler toplanır'],['Nothing changes','Hiçbir şey değişmez']],['Series is how multistage pumps build pressure.','Kademeli pompalar basıncı bu şekilde artırır.']],
 ['If speed doubles, flow…','Devir iki katına çıkarsa debi ne olur?',[['Roughly doubles','Yaklaşık iki katına çıkar'],['Quadruples','Dört katına çıkar'],['Halves','Yarıya iner']],['Affinity laws: flow ∝ speed, head ∝ speed².','Afinite yasaları: debi devirle, basma yüksekliği devrin karesiyle orantılı.']],
 ['10 bar is roughly how many metres of water?','10 bar yaklaşık kaç metre su sütunudur?',[['~100 m','~100 m'],['10 m','10 m'],['1,000 m','1.000 m']],['1 bar ≈ 10.2 m of water.','1 bar ≈ 10,2 m su sütunu.']],
 ['What is the point of highest efficiency called?','Pompanın en verimli çalıştığı noktaya ne denir?',[['BEP (Best Efficiency Point)','BEP (Best Efficiency Point)'],['Churn point','Churn noktası'],['NPSH point','NPSH noktası']],['Running near BEP means less wear and less energy.','BEP yakınında çalışmak daha az aşınma ve enerji demektir.']],
 ['Why keep the suction line short and wide?','Emme hattı neden kısa ve geniş tutulur?',[['To cut friction loss and cavitation risk','Sürtünme kaybını ve kavitasyon riskini azaltmak için'],['It is cheaper','Daha ucuz olduğu için'],['To raise pressure','Basıncı artırmak için']],['Less loss on suction means more NPSH available.','Emmede az kayıp, daha fazla mevcut NPSH demektir.']],
 ['What does "UL Listed" mean?','"UL listeli" ne demek?',[['Tested by UL, found to meet the standard and listed','UL tarafından test edilip standarda uygun bulunmuş ve listelenmiş'],['UL manufactured it','Ürünü UL üretmiş'],['It can only be sold in the USA','Sadece ABD\'de satılabilir']],['UL tests and lists; the maker still builds it.','UL test eder ve listeler; üretimi üretici yapar.']],
 ['Who issues FM approval?','FM onayını hangi kuruluş verir?',[['FM Approvals (FM Global\'s certification arm)','FM Approvals (FM Global\'in sertifikasyon birimi)'],['A federal motor agency','Federal Motor Ajansı'],['The fire department','İtfaiye Müdürlüğü']],['FM Approvals belongs to the insurer FM Global.','FM Approvals, sigorta şirketi FM Global\'e bağlıdır.']],
 ['What does a UL/FM certificate cover?','UL/FM sertifikası neyi kapsar?',[['A specific model and configuration; changing parts can affect it','Belirli bir model ve konfigürasyonu; parça değişirse geçerliliği etkilenebilir'],['Every product of the brand','Markanın her ürününü'],['It stays valid whatever you change','Her değişiklikte geçerli kalır']],['Certification is tied to the listed configuration.','Sertifika listelenen konfigürasyona bağlıdır.']],
 ['What is a witness test?','Tanıklı test (witness test) nedir?',[['The customer or their rep attends the factory performance test','Müşteri ya da temsilcisinin fabrikadaki performans testine bizzat katılması'],['A video of the test','Testin videosu'],['A fire drill on site','Sahada yangın tatbikatı']],['The customer sees the curve measured with their own eyes.','Müşteri eğrinin ölçülmesini kendi gözüyle görür.']],
 ['What is on a fire pump nameplate?','Yangın pompası etiketinde ne bulunur?',[['Rated flow, rated pressure, speed and approval marks','Anma debisi, anma basıncı, devir ve onay işaretleri'],['Only the brand','Sadece marka'],['The sales price','Satış fiyatı']],['The nameplate is the pump\'s ID card.','Etiket pompanın kimlik kartıdır.']],
 ['In a UL listed fire pump set, the controller must be…','UL listeli bir yangın pompası setinde kontrol panosu için ne gerekir?',[['Listed/approved as a fire pump controller too','Pano da yangın pompası panosu olarak listeli/onaylı olmalı'],['Any motor starter is fine','Herhangi bir motor panosu yeter'],['No controller is needed','Pano gerekmez']],['NFPA 20 requires a listed fire pump controller.','NFPA 20 listeli bir yangın pompası panosu ister.']]];
let qzWait=420+Math.random()*240;
function qzTick(dt){if(!S.emp[1]||!has('staff'))return;qzWait-=dt;if(qzWait>0)return;if(!slotFree()||document.hidden){qzWait=20;return;}slotTake();qzWait=(480+Math.random()*300)*(1-.1*cLv('edu'));qzAsk();}
function qzAsk(){if(!S.qzA||S.qzA.length>=QZ.length)S.qzA=[];const pool=QZ.map((_,i)=>i).filter(i=>!S.qzA.includes(i)),qi=pool[Math.random()*pool.length|0],q=QZ[qi];S.qzA.push(qi);
  const ord=[0,1,2].sort(()=>Math.random()-.5);
  sayC(LL('Selin: "Quick question! ','Selin: "Kısa bir soru! ')+LL(q[0],q[1])+'"',ord.map(i=>[LL(q[2][i][0],q[2][i][1]),()=>{qzRes(qi,i===0);return null;}]).concat([[LL('Later','Sonra'),()=>null,1]]));}
function qzRes(qi,ok){const q=QZ[qi];if(ok){S.qzOk=(S.qzOk||0)+1;const g=Math.max(300,income()*40);gain(g);sfx('win',15);toast(LL('Correct! +','Doğru! +')+fmtM(g)+((S.qzOk%5===0&&S.qzOk<=25)?LL(' · technical score +1',' · teknik puan +1'):''));}
  setTimeout(()=>say('Selin: '+(ok?LL('Exactly. ','Aynen öyle. '):LL('Not quite. ','Tam değil. '))+LL(q[3][0],q[3][1]),'OK',null),250);save();}
/* new tender types */
Object.assign(TT,{
 sky:{st:2,nk:1.4,rk:2.5,dk:1.1,p:1,q:2000,b:14,ic:'🏙️',names:['Skyscraper','Residential tower']},
 mall:{st:2,nk:1.5,rk:2.4,dk:1,p:2,q:3800,b:10,ic:'🏟️',names:['Shopping mall','Stadium']},
 tun:{st:3,nk:2,rk:2.6,dk:1.3,p:4,q:2600,b:6,ic:'🚇',names:['Metro line','Road tunnel']},
 ref:{st:3,nk:2.6,rk:3.2,dk:1.1,p:3,q:7500,b:12,ic:'🏭',names:['Refinery','Petrochemical plant'],cert:1}});
Object.assign(TTN,{sky:['skyscraper','gökdelen'],mall:['mall and stadium','AVM ve stadyum'],tun:['tunnel','tünel'],ref:['refinery','rafineri']});
Object.assign(DELTK,{sky:'YPK',mall:'YPK',tun:'HDN',ref:'TRB'});
Object.assign(TRD,{'Skyscraper':'Gökdelen','Residential tower':'Konut kulesi','Stadium':'Stadyum','Metro line':'Metro hattı','Road tunnel':'Karayolu tüneli','Refinery':'Rafineri','Petrochemical plant':'Petrokimya tesisi'});
const ttOk=(x,st)=>TT[x].st<=Math.max(1,st)&&(!TT[x].cert||(S.cert||0)>=5);
const TTX2={
 sky:()=>({main:LL('Zoned fire pumps + booster sets','Zonlu yangın pompaları + hidrofor setleri'),ext:LL('Diesel fire pump','Dizel yangın pompası'),extW:LL('diesel engine','dizel motor'),
  comps:[['⚙',LL('Low and high zone fire pumps','Alçak ve yüksek zon yangın pompaları'),LL('our production','bizim üretim')],['💧',LL('Booster sets per zone','Zon başına hidrofor setleri'),LL('our production','bizim üretim')],['⛽',LL('Diesel fire pump','Dizel yangın pompası'),LL('external supply','dış tedarik')]],
  det:[LL('The tower is split into pressure zones','Kule basınç zonlarına ayrılır'),LL('High zone pumps take suction from the low zone','Yüksek zon pompaları alçak zondan beslenir'),LL('Pressure reducing valves protect the lower floors','Basınç düşürücüler alt katları korur'),LL('Acceptance: 2,000 L/min at 14 bar','Kabul: 14 barda 2.000 L/dk')],
  q:LL('Mr. Erol: "I took the stairs to the top floor to inspect. The lift was for the pumps."','Erol Bey: "Denetlemek için en üst kata merdivenle çıktım. Asansör pompalar içindi."')}),
 mall:()=>({main:LL('Sprinkler and hydrant fire pumps','Sprinkler ve hidrant yangın pompaları'),ext:LL('Diesel fire pump','Dizel yangın pompası'),extW:LL('diesel engine','dizel motor'),
  comps:[['⚙',LL('Electric fire pumps','Elektrikli yangın pompaları'),LL('our production','bizim üretim')],['⛽',LL('Diesel fire pump','Dizel yangın pompası'),LL('external supply','dış tedarik')],['◎',LL('Jockey pump','Jokey pompa'),LL('from stock','stoktan')]],
  det:[LL('Sprinklers cover every shop and the car park','Sprinkler her mağazayı ve otoparkı kapsar'),LL('A hydrant ring runs around the building','Binanın çevresinde hidrant halkası var'),LL('Big crowds on opening day','Açılış gününde büyük kalabalık'),LL('Acceptance: 3,800 L/min at 10 bar','Kabul: 10 barda 3.800 L/dk')],
  q:LL('Mr. Erol: "They asked me to kick off the opening match. I kicked the ribbon instead."','Erol Bey: "Açılış maçının başlama vuruşunu benden istediler. Ben kurdeleye vurdum."')}),
 tun:()=>({main:LL('Drainage pumps with N+1 standby','N+1 yedekli drenaj pompaları'),ext:LL('Large motors','Büyük motorlar'),extW:LL('large motors','büyük motorlar'),
  comps:[['🌊',LL('Submersible drainage pumps','Dalgıç drenaj pompaları'),LL('our production','bizim üretim')],['⚙',LL('Standby pump','Yedek pompa'),LL('our production','bizim üretim')],['⚡',LL('Large motors','Büyük motorlar'),LL('external supply','dış tedarik')]],
  det:[LL('Sumps at the lowest points of the tunnel','Tünelin en alçak noktalarında toplama çukurları'),LL('One pump always on standby','Bir pompa her zaman yedekte'),LL('Fire water drains away fast','Yangın suyu hızla tahliye edilir'),LL('Acceptance: 2,600 L/min at 6 bar','Kabul: 6 barda 2.600 L/dk')],
  q:LL('Mr. Erol: "I said I wanted to see the light at the end of the tunnel. They gave me a torch."','Erol Bey: "Tünelin sonundaki ışığı görmek istedim dedim. Elime fener verdiler."')}),
 ref:()=>({main:LL('Foam system fire pumps','Köpüklü sistem yangın pompaları'),ext:LL('Large diesel fire pumps','Büyük dizel yangın pompaları'),extW:LL('diesel engines','dizel motorlar'),
  comps:[['⚙',LL('Electric fire pumps (UL/FM)','Elektrikli yangın pompaları (UL/FM)'),LL('our production','bizim üretim')],['⛽',LL('Large diesel fire pumps (UL/FM)','Büyük dizel yangın pompaları (UL/FM)'),LL('external supply','dış tedarik')],['🧯',LL('Foam proportioning','Köpük oranlayıcı'),LL('from stock','stoktan')]],
  det:[LL('Only UL Listed and FM Approved equipment','Sadece UL listeli ve FM onaylı ekipman'),LL('Foam protects the tank farm','Köpük tank sahasını korur'),LL('Diesel pumps carry the main duty','Ana yükü dizel pompalar taşır'),LL('Acceptance: 7,500 L/min at 12 bar','Kabul: 12 barda 7.500 L/dk')],
  q:LL('Mr. Erol: "I wore a hard hat all day. Ms. Gülgün says it suits me."','Erol Bey: "Bütün gün baret taktım. Gülgün Hanım yakıştı diyor."')})};
Object.assign(LETTERS,{
 sky:{f:['Tower residents\' board','Kule yönetim kurulu'],t:["Water reaches the 45th floor and the sprinklers are ready on every level. The penthouse owner sends his thanks and a slice of cake.","Su 45. kata çıkıyor, sprinkler her katta hazır. Çatı katı sakini teşekkür ediyor, bir dilim de pasta gönderdi."]},
 mall:{f:['Mall and stadium operator','AVM ve stadyum işletmesi'],t:["The fire inspection passed on opening day. Mr. Erol's ribbon kick is now our most watched video.","Açılış günü yangın denetimi sorunsuz geçti. Erol Bey'in kurdeleye vurduğu video en çok izlenen videomuz oldu."]},
 tun:{f:['Metro operations','Metro işletmesi'],t:["The tunnel stayed dry through the heaviest rain of the year. The standby pump has not even woken up yet.","Tünel yılın en sert yağmurunda bile kuru kaldı. Yedek pompa daha uyanmadı bile."]},
 ref:{f:['Refinery safety manager','Rafineri iş güvenliği müdürü'],t:["Every pump arrived with its UL and FM paperwork in perfect order. Our insurer called just to say well done.","Her pompa UL ve FM evraklarıyla eksiksiz geldi. Sigortacımız sırf tebrik etmek için aradı."]}});
/* UL/FM certification journey */
const CERT=[['Technical file','Teknik dosya',5e8,120],['Prototype test','Prototip testi',2e9,240],['Witness test','Tanıklı test',1e10,360],['Factory audit','Fabrika denetimi',4e10,480],['Certificate ceremony','Sertifika töreni',1e11,300]];
const CERTL=[['Selin: "The technical file is ready. 300 pages. I numbered every one."','Selin: "Teknik dosya hazır. 300 sayfa. Hepsini numaraladım."'],['Selin: "The prototype hit its curve on the first run."','Selin: "Prototip eğrisini ilk denemede tuttu."'],['Mr. Erol: "The inspector is here! Everyone smile! Not too much!" The witness test passed.','Erol Bey: "Denetçi geldi! Herkes gülümsesin! Çok değil!" Tanıklı test geçti.'],['Begüm: "Every document is in the folder. Even the napkin contract, framed."','Begüm: "Bütün evraklar klasörde. Peçeteye yazılan sözleşme bile, çerçeveli."'],['Ms. Gülgün: "UL Listed and FM Approved. Erol, you may give a speech. A short one."','Gülgün Hanım: "UL listeli ve FM onaylı. Erol, konuşma yapabilirsin. Kısa olsun."']];
const certOn=()=>stageIdx()>=2&&S.prod[2];
function certHtml(){if(!has('staff')||!S.prod[2])return '';const n=S.cert||0,c=S.certCur;let h=`<h3 class="sec">${LL('UL/FM certification','UL/FM sertifikası')} <small>${LL('permanent · opens refinery tenders','kalıcı · rafineri ihalelerini açar')}</small></h3>`;
  if(n>=5)return h+`<div class="item"><div class="badge" style="background:#2f9e5b">📜</div><div><h3>${LL('UL Listed · FM Approved','UL listeli · FM onaylı')}</h3><p>${LL('Refinery tenders open · technical score +4 in hospital, airport and refinery tenders','Rafineri ihaleleri açık · hastane, havalimanı ve rafinerilerde teknik puan +4')}</p></div><div class="hired">✓</div></div>`;
  if(!certOn())return h+`<div class="item locked"><div class="badge" style="background:#7b3fa0">📜</div><div><h3>${LL('UL/FM certification','UL/FM sertifikası')}</h3><p>${LL('Opens at the Regional Plant stage.','Bölge Fabrikası aşamasında açılır.')}</p></div><div></div></div>`;
  const dots=CERT.map((_,j)=>`<i class="${j<n?'on':''}"></i>`).join('');
  return h+`<div class="item rdb"><div class="badge" style="background:#b8860b">📜</div><div><h3>${LL('Step ','Adım ')}${n+1}/5 · ${LL(CERT[n][0],CERT[n][1])}</h3><p id="certP">${c?'':mmS(CERT[n][3])}</p><div class="rdd">${dots}</div></div>${c?'<div class="hired" id="certT"></div>':`<button data-cert="1">${fmtM(CERT[n][2])}</button>`}</div>`;}
function certUI(){const c=S.certCur;if(c&&$('certT')){const left=(c.end-Date.now())/1000;$('certT').textContent=mmss(left);}const b=document.querySelector('[data-cert]');if(b)b.disabled=S.money<CERT[S.cert||0][2];}
function certStart(){const n=S.cert||0;if(n>=5||S.certCur||!certOn())return;const c=CERT[n][2];if(S.money<c)return;S.money-=c;S.certCur={j:n,end:Date.now()+CERT[n][3]*1000};sfx('build',20);toast(LL('Started: ','Başladı: ')+LL(CERT[n][0],CERT[n][1]));renderList();updateUI();save();}
function certTick(){const c=S.certCur;if(!c||Date.now()<c.end)return;S.cert=Math.max(S.cert||0,c.j+1);S.certCur=null;sfx('badge',[20,40,20]);const L=CERTL[c.j];
  if(S.cert>=5){albMs('cert');modal(LL('UL Listed · FM Approved!','UL listeli · FM onaylı!'),'',LL('Hooray','Yaşasın'),'<div class="rl"><div>'+LL('Refinery tenders are now open.','Rafineri ihaleleri artık açık.')+'</div><div>'+LL('Technical score +4 in hospital, airport and refinery tenders.','Hastane, havalimanı ve rafineri ihalelerinde teknik puan +4.')+'</div><div>'+LL(L[0],L[1])+'</div></div>','g');}
  else{setExpr(c.j===2?'xs':'xh',4000);modal(LL('Certification step done','Sertifika adımı tamam'),'',LL('Next step','Sıradaki adım'),'<div class="rl"><div><b>'+LL(CERT[c.j][0],CERT[c.j][1])+' ✓</b></div><div>'+LL(L[0],L[1])+'</div></div>');}
  if(tab==='d')renderList();save();}
MSI.cert='📜';Object.assign(TRD,{'UL/FM certification':'UL/FM sertifikası'});
const ALBX={sky:'<rect x="34" y="8" width="20" height="56" fill="#6b8fb0"/>'+[0,1,2,3,4,5,6,7,8].map(r=>[0,1].map(q=>`<rect x="${37+q*8}" y="${11+r*6}" width="5" height="3" fill="#ffe7a3"/>`).join('')).join('')+'<rect x="42" y="2" width="4" height="7" fill="#9aa3a0"/>',
 mall:'<rect x="14" y="40" width="60" height="24" fill="#e8e2d6"/><path d="M14 40 q30 -22 60 0z" fill="#c9503a"/><rect x="38" y="50" width="12" height="14" fill="#9fd3f0"/>',
 tun:'<path d="M16 64 v-16 a28 22 0 0 1 56 0 v16z" fill="#8a7a6a"/><path d="M26 64 v-12 a18 14 0 0 1 36 0 v12z" fill="#2b2b38"/><rect x="40" y="58" width="8" height="2" fill="#ffd23d"/>',
 ref:'<rect x="56" y="14" width="6" height="50" fill="#9aa3a0"/><path d="M57 14 q2 -6 6 -8" stroke="#e0342b" stroke-width="2" fill="none"/><rect x="18" y="40" width="16" height="24" rx="4" fill="#d8d2c4"/><rect x="36" y="46" width="16" height="18" rx="4" fill="#d8d2c4"/>'};
/* ---------- Tur C: line balance + campus ---------- */
const BALM=[[300,.25],[200,.2],[100,.15],[50,.1],[25,.05]];
function balInfo(){const L=[0,1,2,3,4].map(i=>S.lv[i]||0),op=[0,1,2,3,4].filter(i=>L[i]>0);let mn=Infinity,mx=0,w=-1;op.forEach(i=>{if(L[i]<mn){mn=L[i];w=i;}if(L[i]>mx)mx=L[i];});
  const low=Math.min(...L),wl=L.indexOf(low),m=BALM.find(x=>low>=x[0]),b=m?m[1]:0,nx=[25,50,100,200,300].find(x=>low<x),r=op.length>=2?mn/mx:0;
  return {r,b,w:op.length>=2&&r<.8?w:-1,n:op.length,low,wl,nx,all:op.length===5};}
function balMul(){return 1;}
const dName=i=>LANG==='tr'?(TRD[DEPTS[i].n]||DEPTS[i].n):DEPTS[i].n;
function balHtml(bi){if(bi.n<2)return '';const f=x=>LANG==='tr'?'%'+x:x+'%',bp=Math.round(bi.b*100);
  const prev=[0,25,50,100,200,300].filter(x=>x<=bi.low).pop(),pc=bi.nx?Math.round((bi.low-prev)/(bi.nx-prev)*100):100,nb=bi.nx?Math.round(BALM.find(x=>x[0]===bi.nx)[1]*100):0;
  let t;if(!bi.all)t=LL('Open all 5 production departments. The bonus grows as your weakest department levels up (25, 50, 100, 200, 300).','5 üretim bölümünün hepsini aç. Bonus en zayıf bölümün seviyesiyle büyür (25, 50, 100, 200, 300).')+' '+LL('Next to open: ','Sıradaki: ')+'<b>'+dName(bi.wl)+'</b>';
  else if(bi.nx)t=LL('Weakest: ','En zayıf: ')+'<b>'+dName(bi.wl)+'</b> ('+LL('Lv ','Sv ')+bi.low+'). '+LL('At level '+bi.nx+' the bonus becomes +'+nb+'%.',bi.nx+'. seviyede bonus +%'+nb+' olur.')+' '+LL('Upgrading never lowers production.','Hiçbir yükseltme üretimi düşürmez.');
  else t=LL('Every department is level 300+. Full bonus!','Bütün bölümler 300+ seviyede. Tam bonus!');
  return `<div class="ipo bal"><div class="mrow"><b>${LL('Line balance','Hat dengesi')}</b><span>${LL('bonus','bonus')} <b class="pos">+${f(bp)}</b>${bi.nx&&bi.all?' → +'+f(nb):''}</span></div><div class="prog"><i style="width:${pc}%;background:${bi.nx?'var(--yel)':'#2f9e5b'}"></i></div><p>${t}</p></div>`;}
function crates(bi,W){return '';if(bi.w<0)return '';const i=bi.w,x=i===0?16+W-34:DX[i][0]+6,n=bi.r<.35?4:bi.r<.6?3:2;let s='';for(let k=0;k<n;k++){const cx=x+(k%2)*13,cy=158-Math.floor(k/2)*11;s+=`<rect x="${cx}" y="${cy}" width="12" height="11" rx="1" fill="#c98d4a" stroke="#8a5a2b" stroke-width="1"/><path d="M${cx} ${cy+5.5} h12" stroke="#8a5a2b" stroke-width="1"/>`;}return s;}
let balWT=60;
function balTick(dt){return;balWT-=dt;if(balWT>0)return;balWT=60;const bi=balInfo();if(bi.w<0||bi.r>=.5){if(bi.w<0)S.balWarn=-1;return;}if(S.balWarn===bi.w||!S.emp[0]||!slotFree())return;S.balWarn=bi.w;slotTake();
  rizaShow(LL(dName(bi.w)+' is the bottleneck! Parts are piling up.',dName(bi.w)+' tıkandı! Kasalar birikiyor.'),3600);}
/* campus */
const CAMP={kan:{n:['Canteen','Kantin'],ic:'🍲',c:5e5,st:1,d:['Morale drops 8% slower per level','Seviye başına moral %8 daha yavaş düşer'],col:'#e0342b'},
 edu:{n:['Training centre','Eğitim merkezi'],ic:'🎓',c:5e6,st:1,d:['Staff training 8% cheaper, Selin asks 10% more often per level','Seviye başına eğitim %8 ucuz, Selin %10 daha sık soru sorar'],col:'#2b6cb0'},
 sun:{n:['Solar field','Güneş paneli tarlası'],ic:'☀️',c:5e7,st:2,d:['Upkeep 5% lower per level','Seviye başına bakım-işletme %5 düşük'],col:'#d4a017'},
 dep:{n:['Logistics depot','Depo / lojistik merkezi'],ic:'📦',c:2e8,st:2,d:['Supply wait 5% shorter, +1 steel lot per purchase per level','Seviye başına tedarik beklemesi %5 kısa, çelik alımında +1 parti'],col:'#7b4a2a'}};
const CAMPMAX=5;
function cLv(k){return (S.camp&&S.camp[k])||0;}
const campCost=k=>CAMP[k].c*4**cLv(k);
function campOn(){return stageIdx()>=2||(stageIdx()>=1&&S.life>=stT(1)*30);}
function campHtml(){if(!campOn())return '';let h=`<h3 class="sec">${LL('Campus','Kampüs')} <small>${LL('rebuilt in each country','her ülkede yeniden kurulur')}</small></h3>`;
  h+=Object.keys(CAMP).map(k=>{const c=CAMP[k],lv=cLv(k),ok=stageIdx()>=c.st&&campOn();
    if(!ok)return `<div class="item locked"><div class="badge" style="background:${c.col}">${c.ic}</div><div><h3>${LL(c.n[0],c.n[1])}</h3><p>${LL('Opens at the Regional Plant stage','Bölge Fabrikası aşamasında açılır')}</p></div><div></div></div>`;
    return `<div class="item"><div class="badge" style="background:${c.col}">${c.ic}</div><div><h3>${LL(c.n[0],c.n[1])} · ${LL('Lv ','Sv ')}${lv}/${CAMPMAX}</h3><p>${LL(c.d[0],c.d[1])}</p></div>${lv>=CAMPMAX?'<div class="hired">MAX</div>':`<button data-camp="${k}">${fmtM(campCost(k))}</button>`}</div>`;}).join('');return h;}
function campBtns(){document.querySelectorAll('[data-camp]').forEach(b=>b.disabled=S.money<campCost(b.dataset.camp));}
function campBuy(k){const c=campCost(k);if(S.money<c||cLv(k)>=CAMPMAX||stageIdx()<CAMP[k].st||!campOn())return;S.money-=c;if(!S.camp)S.camp={};const was=cLv(k);S.camp[k]=was+1;sfx(was?'buy':'build',20);
  if(!was){toast(LL('Built: ','Kuruldu: ')+LL(CAMP[k].n[0],CAMP[k].n[1]));drawnStage=-1;drawScene();const x=campX(k);if(x!=null){camFocusX=x+28;camFocusT=performance.now()+4500;camHold=0;camUpdate(true);}}renderList();updateUI();save();}
const campList=()=>Object.keys(CAMP).filter(k=>cLv(k)>0);
function campX(k){const i=campList().indexOf(k);return i<0?null:1000+(S.acqC||[]).length*74+i*70;}
function campB(){return campList().map((k,i)=>{const x=campX(k),c=CAMP[k];let body='';
  if(k==='sun')body=[0,1,2].map(r=>`<path d="M${x+2+r*19} 168 l6 -16 h12 l-6 16z" fill="#2f4a6e" stroke="#9fb4e0" stroke-width=".8"/><rect x="${x+8+r*19}" y="166" width="2" height="4" fill="#6b7c80"/>`).join('');
  else{const col=k==='kan'?'#f3d9a9':k==='edu'?'#cfe0f2':'#b8b0a3',rf=k==='kan'?'#e0342b':k==='edu'?'#2b6cb0':'#6b5a52';
    body=`<rect x="${x}" y="134" width="58" height="36" fill="${col}"/><path d="M${x-3} 134 L${x+29} 118 L${x+61} 134z" fill="${rf}"/>`+(k==='kan'?`<path d="M${x+6} 146 h46 l-4 6 h-38z" fill="#e0342b"/><path d="M${x+10} 146 v6 M${x+20} 146 v6 M${x+30} 146 v6 M${x+40} 146 v6" stroke="#fff" stroke-width="2"/>`:'')+(k==='dep'?`<rect x="${x+14}" y="148" width="30" height="22" fill="#6b5a52"/><path d="M${x+14} 152 h30 M${x+14} 157 h30 M${x+14} 162 h30" stroke="#8a7a6a"/>`:`<rect x="${x+23}" y="154" width="12" height="16" fill="#5a4a40"/>`)+(k==='edu'?`<line x1="${x+50}" y1="118" x2="${x+50}" y2="100" stroke="#9aa3a0" stroke-width="1.5"/><path d="M${x+50} 100 h12 l-3 4 l3 4 h-12z" fill="#2f9e5b"/>`:'');}
  return `<g>${body}<rect x="${x+4}" y="${k==='sun'?140:137}" width="50" height="10" rx="3" fill="#ffffffe6"/><text x="${x+29}" y="${k==='sun'?147.5:144.5}" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="6.5" fill="#3a2a20">${c.ic} ${({kan:LL('Canteen','Kantin'),edu:LL('Training','Eğitim'),sun:LL('Solar','Güneş'),dep:LL('Depot','Depo')})[k]}</text></g>`;}).join('');}
Object.assign(TRD,{'Campus':'Kampüs'});
/* ---------- Tur D: dealer network + country challenges ---------- */
const dlLv=i=>((S.dl||{})[i])||0;
const dlOn=()=>stageIdx()>=2&&S.tenderShown&&has('staff');
const dlCount=()=>Object.keys(S.dl||{}).filter(k=>S.dl[k]>0).length;
function dlB(){let b=0;Object.values(S.dl||{}).forEach(l=>{b+=l>=3?.06:l>=2?.045:l>=1?.03:0;});return b;}
function dlCost(i){const l=dlLv(i),u=2e5*12**(S.cn||0),base=u*3**dlCount()*((S.map||[]).includes(i)?.5:1);return l===0?base:l===1?u*3**Math.max(0,dlCount()-1)*2:u*3**Math.max(0,dlCount()-1)*6;}
const DLS=[['—','—'],['Dealer','Bayi'],['STEP-1','STEP-1'],['STEP-2','STEP-2']];
let dlSig='';
function dlUI(){const b=$('dlBox');if(!b)return;if(!dlOn()){if(b.innerHTML)b.innerHTML='';dlSig='';return;}
  const sig=[JSON.stringify(S.dl||{}),(S.map||[]).join(','),LANG,S.cn||0].join('|');if(sig!==dlSig){dlSig=sig;
    b.innerHTML=`<div class="mrow" style="margin-top:8px"><b>${LL('Dealer network','Bayi ağı')}</b><span>${dlCount()}/8 · ${LL('sales','satış')} <b class="pos">+${LANG==='tr'?'%'+Math.round(dlB()*100):Math.round(dlB()*100)+'%'}</b></span></div><p class="note" style="text-align:left">${LL('Dealers add sales and send dealer orders. STEP-1 and STEP-2 training make them stronger; at STEP-2 they also sell fire pump sets. Won regions halve the opening cost.','Bayiler satış ekler ve bayi siparişi gönderir. STEP-1 ve STEP-2 eğitimi onları güçlendirir; STEP-2\'de yangın pompası seti de satarlar. Kazanılmış bölgede bayi açmak yarı fiyat.')}</p><div class="dlg">`+
      CITY.map((c,i)=>{const l=dlLv(i);return `<div class="dlc${l?' on':''}"><b>${cityN(i)}</b><small>${LL(DLS[l][0],DLS[l][1])}${'★'.repeat(Math.max(0,l-1))}</small>${l>=3?'<span class="pos">✓</span>':`<button data-dl="${i}">${l===0?LL('Open','Aç'):l===1?'STEP-1':'STEP-2'} · ${fmtM(dlCost(i))}</button>`}</div>`;}).join('')+'</div>';}
  b.querySelectorAll('[data-dl]').forEach(x=>x.disabled=S.money<dlCost(+x.dataset.dl));}
$('dlBox').addEventListener('click',e=>{const x=e.target.closest('[data-dl]');if(!x||x.disabled)return;const i=+x.dataset.dl,c=dlCost(i);if(S.money<c)return;S.money-=c;if(!S.dl)S.dl={};const l=dlLv(i)+1;S.dl[i]=l;sfx(l===1?'build':'win',20);
  toast(l===1?LL('New dealer in ','Yeni bayi: ')+cityN(i):LL('Dealer training done: ','Bayi eğitimi tamam: ')+cityN(i)+' · '+DLS[l][0]);dlSig='';mapSig='';dlUI();mapUI();updateUI();save();});
function dlOffer(){const ks=Object.keys(S.dl||{}).filter(k=>S.dl[k]>0);if(!ks.length||Math.random()>.35)return null;const i=+ks[Math.random()*ks.length|0],l=S.dl[i];
  const p=l>=3&&S.prod[2]&&Math.random()<.5?2:(S.prod[1]&&Math.random()<.5?1:0);return mkOffer({dealer:true,p,c:LL('Dealer order · ','Bayi siparişi · ')+cityN(i)});}
function dlPins(){return Object.keys(S.dl||{}).filter(k=>S.dl[k]>0).map(k=>{const c=CITY[+k],l=S.dl[k];return `<g transform="translate(${c[2]+9} ${c[3]-9})"><rect x="-6" y="-6" width="12" height="12" rx="3" fill="#2b6cb0" stroke="#fff" stroke-width="1.5"/><text y="3.5" text-anchor="middle" font-size="8" font-weight="800" fill="#fff" font-family="Nunito">${l>=3?'2':l>=2?'1':'B'}</text></g>`;}).join('');}
/* country challenges */
const CHL={
 slow:{n:['Crisis country','Kriz ülkesi'],d:['Production ×0.5 here','Bu ülkede üretim ×0,5'],r:['Reward: +15% production forever','Ödül: kalıcı +%15 üretim']},
 tight:{n:['Tight deadlines','Sıkı terminler'],d:['All deadlines 30% shorter','Bütün terminler %30 kısa'],r:['Reward: tender revenue +10% forever','Ödül: kalıcı ihale geliri +%10']},
 nodsl:{n:['No diesel in stock','Stokta dizel yok'],d:['Tenders: no "buy from stock" plan, supply waits ×1.5','İhalelerde "stoktan al" planı yok, tedarik beklemesi ×1,5'],r:['Reward: supply waits −15% forever','Ödül: kalıcı tedarik beklemesi −%15']},
 nooff:{n:['No offices','Ofissiz ülke'],d:['Purchasing, Logistics and HR are closed here','Satınalma, Lojistik ve İK bu ülkede kapalı'],r:['Reward: materials −10% forever','Ödül: kalıcı malzeme −%10']}};
function chOn(k){return S.ch===k;}function chDone(k){return (S.chDone||[]).includes(k);}
let chSig='';
function chUI(){const b=$('abCh');if(!b)return;if(!abEl()){if(b.innerHTML)b.innerHTML='';chSig='';return;}const sel=S.chNext||'';const sig=[sel,(S.chDone||[]).join(','),S.ch||'',LANG].join('|');if(sig===chSig)return;chSig=sig;
  b.innerHTML=`<p class="note" style="text-align:left;margin-top:6px"><b>${LL('Optional challenge for the next country','Sonraki ülke için isteğe bağlı meydan okuma')}</b></p><div class="chips sup"><button class="chip${!sel?' on':''}" data-ch="">${LL('None','Yok')}</button>`+Object.keys(CHL).map(k=>`<button class="chip${sel===k?' on':''}" data-ch="${k}">${chDone(k)?'✓ ':''}${LL(CHL[k].n[0],CHL[k].n[1])}</button>`).join('')+`</div><p class="note" style="text-align:left">${sel?LL(CHL[sel].d[0],CHL[sel].d[1])+' · '+LL(CHL[sel].r[0],CHL[sel].r[1])+(chDone(sel)?' ('+LL('already earned','zaten kazanıldı')+')':'')+' · '+LL('Finish the country (move on again) to win.','Ülkeyi bitirince (tekrar yurt dışına çıkınca) kazanılır.'):LL('Play normally, or pick a rule for a permanent reward.','Normal oyna ya da kalıcı ödül için bir kural seç.')}</p>`+(S.ch?`<p class="note" style="text-align:left">${LL('Active here: ','Bu ülkede aktif: ')}<b>${LL(CHL[S.ch].n[0],CHL[S.ch].n[1])}</b></p>`:'');}
$('abCh').addEventListener('click',e=>{const x=e.target.closest('[data-ch]');if(!x)return;S.chNext=x.dataset.ch||null;sfx('pop');chSig='';chUI();save();});
Object.assign(TRD,{'Dealer network':'Bayi ağı'});
/* ---------- Tur E: seasons, events, final megaproject ---------- */
function season(d){d=d||new Date();const m=d.getMonth();return m===11||m<=1?'win':m<=4?'spr':m<=7?'sum':'aut';}
const SEAS={win:['Winter','Kış','❄'],spr:['Spring','İlkbahar','🌸'],sum:['Summer','Yaz','☀️'],aut:['Autumn','Sonbahar','🍂']};
const BAYRAM=[['R',2026,2,20,22],['K',2026,4,27,30],['R',2027,2,9,11],['K',2027,4,16,19]];
function evNow(d){d=d||new Date();const y=d.getFullYear(),m=d.getMonth(),dd=d.getDate();
  if((m===8&&dd>=25)||(m===9&&dd<=1))return {k:'fsw',id:'fsw'+y};
  if((m===11&&dd>=20)||(m===0&&dd<=7))return {k:'ny',id:'ny'+(m===0?y-1:y)};
  for(const b of BAYRAM)if(y===b[1]&&m===b[2]&&dd>=b[3]&&dd<=b[4])return {k:b[0]==='R'?'ram':'kur',id:b[0]+y};
  return null;}
function ttW(x){let w=1;const s=season();if(s==='win'&&x==='muni')w*=2;if(s==='sum'){if(x==='dc')w*=2;if(x==='muni')w*=1.5;}if(s==='spr'&&x==='hotel')w*=1.5;if(s==='aut'&&(x==='sky'||x==='mall'))w*=1.3;
  const e=evNow();if(e&&e.k==='fsw'&&['hotel','hosp','air','sky','mall','ref'].includes(x))w*=2;return w;}
function wPick(ks){const ws=ks.map(ttW),t=ws.reduce((a,b)=>a+b,0);let r=Math.random()*t;for(let i=0;i<ks.length;i++){r-=ws[i];if(r<=0)return ks[i];}return ks[ks.length-1];}
const EVN={fsw:['Fire Safety Week','Yangından Korunma Haftası','🔥'],ny:['New Year','Yılbaşı','🎄'],ram:['Ramadan Feast','Ramazan Bayramı','🌙'],kur:['Feast of Sacrifice','Kurban Bayramı','🌙']};
let seaSig='',evT=5;
function seasUI(){const z=$('seas'),tg=$('evTag');if(!z||!tg)return;const s=season(),e=evNow(),sig=s+'|'+(e?e.k:'')+'|'+LANG;if(sig===seaSig)return;seaSig=sig;
  let h='';const R=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  if(s==='win'||(e&&e.k==='ny'))h+=R(18,i=>`<i class="sn" style="left:${(i*37)%100}%;animation-duration:${5+i%5}s;animation-delay:-${(i*1.3)%7}s"></i>`);
  else if(s==='aut')h+=R(9,i=>`<i class="lf" style="left:${(i*41)%100}%;animation-duration:${7+i%4}s;animation-delay:-${(i*1.7)%8}s">🍂</i>`);
  else if(s==='spr')h+=R(12,i=>`<i class="pt" style="left:${(i*29)%100}%;animation-duration:${6+i%4}s;animation-delay:-${(i*1.1)%7}s"></i>`);
  if(e&&e.k==='ny')h+=`<div class="xl">${R(16,i=>`<i style="left:${3+i*6.2}%;background:${['#e0342b','#ffc23d','#2f9e5b','#2b6cb0'][i%4]};animation-delay:-${i%4*.3}s"></i>`)}</div>`;
  z.innerHTML=h;const ev=e?EVN[e.k]:null,sl=SEAS[s];tg.textContent=ev?ev[2]+' '+LL(ev[0],ev[1]):sl[2]+' '+LL(sl[0],sl[1]);tg.classList.toggle('ev',!!ev);}
function seaTick(dt){nyTick(dt);hoTick();hqTick(dt);wkTick(dt);legTick();giftTick();evT-=dt;if(evT>0)return;evT=30;seasUI();if(!has('staff')||!freeScene())return;
  const s=season();if(!S.seaSeen||S.seaSeen!==s){const first=!S.seaSeen;S.seaSeen=s;if(!first){const T={win:['Winter is here: more municipal water tenders.','Kış geldi: belediye su ihaleleri arttı.'],spr:['Spring: hotels are getting ready for the season.','İlkbahar: oteller sezona hazırlanıyor.'],sum:['Summer heat: data centers need cooling, towns need water.','Yaz sıcağı: veri merkezleri soğutma, kasabalar su istiyor.'],aut:['Autumn: construction season for towers and malls.','Sonbahar: kule ve AVM inşaat sezonu.']}[s];toast(SEAS[s][2]+' '+LL(T[0],T[1]));}}
  const e=evNow();if(!e)return;if(!S.evSeen)S.evSeen=[];if(S.evSeen.includes(e.id))return;S.evSeen.push(e.id);
  if(e.k==='fsw'){modal(LL('Fire Safety Week!','Yangından Korunma Haftası!'),'',LL("Let's go",'Başlayalım'),'<div class="rl"><div>'+LL('Until 1 October fire pump tenders come twice as often.','1 Ekim\'e kadar yangın pompası ihaleleri iki kat sık geliyor.')+'</div><div>'+LL('Deliver a fire tender this week for a special badge.','Bu hafta bir yangın ihalesi teslim et, özel rozet kazan.')+'</div><div>'+LL('Mr. Erol: "Our favourite week of the year. Red pumps, red tie, red everything."','Erol Bey: "Yılın en sevdiğimiz haftası. Kırmızı pompa, kırmızı kravat, kırmızı her şey."')+'</div></div>');}
  else{const g=Math.max(2000,income()*(e.k==='ny'?600:400));gain(g);if(has('mor'))S.mor=100;morUI&&morUI();
    const L=e.k==='ny'?['Happy New Year, everyone! A New Year bonus from the company. Erol, the tree lights are on a timer, please leave them alone.','Mutlu yıllar herkese! Şirketten yılbaşı ikramiyesi. Erol, ağacın ışıkları zamanlı, lütfen ellemeyin.']:['Happy holidays, everyone! A holiday bonus for the whole team. Enjoy it with your families.','İyi bayramlar herkese! Bütün ekibe bayram ikramiyesi. Ailelerinizle güzel geçsin.'];
    modal(LL(EVN[e.k][0],EVN[e.k][1])+' '+EVN[e.k][2],'',LL('Thank you','Teşekkürler'),'<div class="rl"><div>'+GN()+': "'+LL(L[0],L[1])+'"</div><div><b>+'+fmtM(g)+'</b>'+(has('mor')?' · '+LL('morale 100%','moral %100'):'')+'</div>'+(e.k==='ny'?'<div>🎁 '+LL('Until 7 January: catch gift boxes at the factory and take New Year orders paying 50% more.','7 Ocak\'a kadar: fabrikada hediye kutularını yakala, %50 fazla ödeyen yılbaşı siparişlerini al.')+'</div><div>🎆 '+LL('On New Year\'s Eve, Mr. Erol and Ms. Gülgün have a surprise.','Yılbaşı gecesi Erol Bey ile Gülgün Hanım\'ın bir sürprizi var.')+'</div>':'')+'</div>','g');sfx('fanfare');}
  save();}
/* final megaproject */
const MEGA=[['Land and foundations','Arsa ve temel',5e14,600],['Pump hall','Pompa dairesi',2e15,900],['Twelve giant fire pumps','On iki dev yangın pompası',8e15,1200],['World-record flow test','Dünya rekoru debi testi',2e16,1500],['Grand opening','Büyük açılış',5e16,900]];
const megaOn=()=>(S.cnMax||S.cn||0)>=2&&stageIdx()>=3;
let megaSig='';
function megaUI(){const b=$('megaBox');if(!b)return;const n=S.mega||0;if(!megaOn()&&n<5){b.style.display='none';return;}b.style.display='';const c=S.megaCur,left=c?(c.end-Date.now())/1000:0;
  const sig=[n,!!c,Math.ceil(left/5),LANG,S.money>=(MEGA[n]||[0,0,0])[2]].join('|');if(sig===megaSig)return;megaSig=sig;
  if(n>=5){b.innerHTML=`<div class="bh"><b>🏆 ${LL("World's largest fire pump station",'Dünyanın en büyük yangın pompa istasyonu')}</b></div><p class="note" style="text-align:left">${LL('Completed. Pumpz is in the history books. The game goes on.','Tamamlandı. Pumpz tarih kitaplarında. Oyun devam ediyor.')}</p>${S.hoDone&&S.boss?`<p class="note" style="text-align:left">👑 ${LL('New boss: ','Yeni patron: ')}<b>${esc(BNAME())}</b></p>`:''}<div class="nbtn" style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button class="ghost" data-mega="end">${LL('Watch the finale again','Finali tekrar izle')}</button>${S.hoDone?`<button class="ghost" data-mega="ho">${LL('Watch the handover','Devri tekrar izle')}</button>`:''}</div>`;return;}
  const dots=MEGA.map((_,j)=>`<i class="${j<n?'on':''}"></i>`).join('');
  b.innerHTML=`<div class="bh"><b>🏗️ ${LL('Megaproject','Megaproje')}</b><span class="sm">${n}/5</span></div><p class="note" style="text-align:left">${LL("World's largest fire pump station. Five phases, a finale at the end.",'Dünyanın en büyük yangın pompa istasyonu. Beş aşama, sonunda büyük final.')}</p><div class="rdd">${dots}</div>
   <p style="margin:4px 0"><b>${LL('Phase ','Aşama ')}${n+1}: ${LL(MEGA[n][0],MEGA[n][1])}</b> · ${mmS(MEGA[n][3])}</p>`+(c?`<div class="prog"><i style="width:${Math.min(100,(1-left/MEGA[n][3])*100)}%"></i></div><p class="note" style="text-align:left">${LL('Under construction · ','İnşaat sürüyor · ')}${mmss(left)}</p>`:`<button data-mega="go" ${S.money<MEGA[n][2]?'disabled':''}>${LL('Start','Başlat')} · ${fmtM(MEGA[n][2])}</button>`);}
$('megaBox').addEventListener('click',e=>{const x=e.target.closest('[data-mega]');if(!x||x.disabled)return;if(x.dataset.mega==='end'){megaFinale(true);return;}if(x.dataset.mega==='ho'){hoPlay(true);return;}const n=S.mega||0;if(n>=5||S.megaCur||S.money<MEGA[n][2])return;
  const go=()=>{if(S.money<MEGA[n][2])return;S.money-=MEGA[n][2];S.megaCur={j:n,end:Date.now()+MEGA[n][3]*1000};sfx('build',30);megaSig='';megaUI();updateUI();save();};
  if(n===0)gApprove(LL('Megaproject','Megaproje'),LL("The world's largest fire pump station. Erol has wanted this since our first pump. Approved.",'Dünyanın en büyük yangın pompa istasyonu. Erol bunu ilk pompamızdan beri istiyor. Onaylıyorum.'),go);else go();});
function megaTick(){const c=S.megaCur;if(!c||Date.now()<c.end)return;S.mega=Math.max(S.mega||0,c.j+1);S.megaCur=null;megaSig='';sfx('badge',[20,40,20]);
  const L=[['Rıza: "The foundations are so deep we found my lost wrench."','Rıza: "Temel o kadar derin ki kayıp anahtarımı bulduk."'],['Selin: "The pump hall is ready. It echoes. Mr. Erol is testing the echo."','Selin: "Pompa dairesi hazır. Yankı yapıyor. Erol Bey yankıyı test ediyor."'],['Kaan: "Twelve giant pumps installed. I named them. Mr. Erol renamed them all Erol."','Kaan: "On iki dev pompa yerinde. İsim verdim. Erol Bey hepsinin adını Erol yaptı."'],['Selin: "World record flow! The test bench needed a test bench."','Selin: "Dünya rekoru debi! Test standına test standı lazım oldu."']];
  if(S.mega>=5){albMs('mega');megaFinale(false);}else modal(LL('Megaproject phase done','Megaproje aşaması tamam'),'',LL('Onward','Devam'),'<div class="rl"><div><b>'+LL(MEGA[c.j][0],MEGA[c.j][1])+' ✓</b></div><div>'+LL(L[c.j][0],L[c.j][1])+'</div></div>');save();}
function megaFinale(replay){const i=STORY.length-1;if(!replay&&!S.story.includes(i))S.story.push(i);playStory(i);sfx('fanfare');}
Object.assign(TRD,{'The Grand Opening':'Büyük Açılış',"Ladies and gentlemen, welcome to the world's largest fire pump station!":'Hanımefendiler, beyefendiler, dünyanın en büyük yangın pompa istasyonuna hoş geldiniz!',"Twelve giant pumps, one world record, and not a single napkin contract.":'On iki dev pompa, bir dünya rekoru ve tek bir peçete sözleşmesi bile yok.',"I remember when we had two machines and one was the coffee maker.":'İki makinemiz vardı, biri çay makinesiydi, hatırlıyorum.',"Flow, pressure, certificates: all perfect. I checked twice.":'Debi, basınç, sertifikalar: hepsi kusursuz. İki kez kontrol ettim.',"Every signature is legal. Even Mr. Erol's.":"Bütün imzalar yasal. Erol Bey'inki bile.","Ms. Gülgün... my love... we really built this, didn't we?":'Gülgün Hanım... hayatım... bunu gerçekten biz kurduk, değil mi?',"We did, Erol. Together. From one pump a week to this.":'Kurduk Erol. Birlikte. Haftada bir pompadan buraya.',"The end? No! Keep growing. But first, cake. Begüm, is cake legal?":'Son mu? Hayır! Büyümeye devam. Ama önce pasta. Begüm, pasta yasal mı?',"Megaproject":'Megaproje'});
MSI.mega='🏆';MSI.boss='🔑';
/* ---------- Tidy-up: sub tabs, one-at-a-time scene, toast queue, intros ---------- */
let dSub='dep',eSub='emp',iSub='pmpz';
function subOk(kind,k){if(kind==='i'){if(k==='riv'){rivInit();return rivAll().length>0;}return true;}if(kind==='d'){if(k==='camp')return campOn();if(k==='rd')return has('staff')&&(S.emp[4]||S.prod[2]||(S.cert||0)>0);if(k==='hq')return !!S.hoDone;return true;}if(k==='off')return has('staff')&&['hr','log','pur'].some(x=>offOn(x));return true;}
function subFix(){if(!subOk('i',iSub))iSub='pmpz';if(!subOk('d',dSub))dSub='dep';if(!subOk('e',eSub))eSub='emp';}
function subBar(kind){subFix();const L=(kind==='i'?[['pmpz','Pumpz','Pumpz'],['stk','Stocks','Hisseler'],['riv','Rivals','Rakipler']]:kind==='d'?[['dep','Departments','Bölümler'],['camp','Campus','Kampüs'],['rd','R&D','Ar-Ge'],['hq','Holding','Holding']]:[['emp','Staff','Çalışanlar'],['off','Offices','Ofisler']]).filter(x=>subOk(kind,x[0]));if(L.length<2)return '';const cur=kind==='i'?iSub:kind==='d'?dSub:eSub;
  return `<div class="subt">${L.map(x=>`<button class="${cur===x[0]?'on':''}" data-sub="${kind}:${x[0]}">${LL(x[1],x[2])}${(S.newSub||{})[kind+':'+x[0]]?'<i></i>':''}</button>`).join('')}</div>`;}
function subClick(v){const [k,x]=v.split(':');if(k==='i')iSub=x;else if(k==='d')dSub=x;else eSub=x;if(S.newSub)S.newSub[v]=0;sfx('tap');renderList();}
/* one character/event at a time */
let sceneLock=0;
function slotFree(){return Date.now()>=sceneLock&&freeScene()&&!$('bubble').classList.contains('on')&&!['gvis','gp','riza','selin'].some(id=>$(id)&&$(id).classList.contains('on'));}
function slotTake(ms){sceneLock=Date.now()+(ms||180000);}
/* toast queue */
let tq=[],tqOn=false,toastT=0;
function toast(t){if(!t||tq.includes(t)||(tqOn&&$('toast').textContent===t))return;tq.push(t);if(tq.length>4)tq.splice(0,tq.length-4);if(!tqOn)tqNext();}
function tqNext(){const e=$('toast');if(tq.length&&$('bubble').classList.contains('on')){tqOn=true;e.classList.remove('on');setTimeout(tqNext,700);return;}const t=tq.shift();if(!t){tqOn=false;e.classList.remove('on');return;}tqOn=true;e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>{e.classList.remove('on');setTimeout(tqNext,450);},2600);}
/* staged unlocks */
const catOn=()=>stageIdx()>=1&&!!S.optCat;
function optUI(){const c=$('catB'),g=$('gpB');if(c){c.textContent=LL('Cat Çark: ','Kedi Çark: ')+(S.optCat?LL('on','açık'):LL('off','kapalı'));c.classList.toggle('on',!!S.optCat);}if(g){g.textContent=LL('Golden pump: ','Altın pompa: ')+(S.optGp?LL('on','açık'):LL('off','kapalı'));g.classList.toggle('on',!!S.optGp);}}
$('catB').addEventListener('click',()=>{S.optCat=!S.optCat;sfx('pop');optUI();catMove();save();});$('gpB').addEventListener('click',()=>{S.optGp=!S.optGp;sfx('pop');optUI();if(!S.optGp)$('gp').classList.remove('on');save();});setTimeout(optUI,300);
/* first-time intros */
const INTRO=[
 {k:'skills',c:()=>stageIdx()>=1&&S.emp[0],sec:'o',who:'Rıza',t:['New: skill buttons under "Build pump". Tap my face when it glows!','Yeni: "Pompa üret"in altında yetenek düğmeleri. Yüzüm parlayınca bana dokun!']},
 {k:'camp',c:()=>campOn(),sec:'d',sub:'d:camp',who:'Erol',t:['The campus is open! Canteen and training centre: Factory → Campus.','Kampüs açıldı! Kantin ve eğitim merkezi: Üretim → Kampüs.']},
 {k:'gq',c:()=>gqOn()&&!!S.gq,sec:'o',who:'Gülgün',t:['I set quarterly targets now. My card is under Orders. No penalty if you miss.','Artık çeyrek hedefi koyuyorum. Kartım Siparişler\'de. Tutmazsa ceza yok.']},
 {k:'off',c:()=>['hr','log','pur'].some(k=>offOn(k)),sec:'e',sub:'e:off',who:'Nermin',t:['The offices are open: Staff → Offices. Train your team there too.','Ofisler açıldı: Ekip → Ofisler. Ekibini de oradan eğitebilirsin.']},
 {k:'dl',c:()=>dlOn(),sec:'o',who:'Erol',t:['We can open dealers now! Look under the tender map.','Artık bayi açabiliriz! İhale haritasının altına bak.']},
 {k:'rd',c:()=>!!S.emp[4],sec:'d',sub:'d:rd',who:'Kaan',t:['The R&D lab is ready! Permanent research: Factory → R&D.','Ar-Ge laboratuvarı hazır! Kalıcı araştırmalar: Üretim → Ar-Ge.']},
 {k:'riv',c:()=>has('ipo')&&rivAll().length>0,sec:'i',who:'Begüm',t:['Rival pump companies are on the exchange. Reach 51% and we can take one over.','Rakip pompa firmaları borsada. %51\'e ulaşınca birini satın alabiliriz.']},
 {k:'cert',c:()=>certOn(),sec:'d',sub:'d:rd',who:'Selin',t:['We can start UL/FM certification under Factory → R&D. It opens refinery tenders.','Üretim → Ar-Ge\'den UL/FM sertifikasına başlayabiliriz. Rafineri ihalelerini açar.']},
 {k:'mega',c:()=>megaOn(),sec:'o',who:'Gülgün',t:["The megaproject is waiting under Orders. The world's largest fire pump station.",'Megaproje Siparişler\'de bekliyor. Dünyanın en büyük yangın pompa istasyonu.']}];
let introT=8;
function introTick(dt){introT-=dt;if(introT>0)return;introT=8;if(!S.intro)S.intro=[];const it=INTRO.find(x=>!S.intro.includes(x.k)&&x.c());if(!it||!slotFree())return;
  slotTake();S.intro.push(it.k);if(!S.newDot)S.newDot={};if(it.sec&&it.sec!==sec)S.newDot[it.sec]=1;if(it.sub){if(!S.newSub)S.newSub={};S.newSub[it.sub]=1;}
  say(it.who+': "'+LL(it.t[0],it.t[1])+'"',LL('Got it','Anladım'),null);sfx('badge');navUI();save();}
$('subBar').addEventListener('click',e=>{const b=e.target.closest('[data-sub]');if(b)subClick(b.dataset.sub);});
/* ---- factory line stations (Office-style) ---- */
const ST_EMP=[0,4,6,1,2,5],ST_T=[1.2,3,6,12,30,90],ST_WALL=['#7a3a2e','#8a5a2a','#7d6522','#2f5e44','#2a4766','#4b2c63'],ST_X=[158,166,170,166,160,166];
const stHas=(l,a)=>l>=a;
function stPile(){if(!S.pile||S.pile.length!==6)S.pile=[0,0,0,0,0,0];return S.pile;}
const stAuto=i=>!!S.emp[ST_EMP[i]]||!!(S.ac&&S.ac[i]);
const acCost=i=>DEPTS[i].c*20;
const stTot=()=>stPile().reduce((a,b)=>a+b,0);
function stMoney(i){return deptRate(i)*effMul('prod')*achMul()*(boosting()?S.bx:1)*morMul()*price()*divMul();}
function stCycT(i){return ST_T[i]/mile(S.lv[i])**.5;}
/* money earned by the line: staffed stations bank it, the others pile it up */
function stEarn(v){const tot=DEPTS.reduce((a,_,i)=>a+deptRate(i),0);S.life+=v;S.earned+=v;if(tot<=0){S.money+=v;return;}const P=stPile();DEPTS.forEach((_,i)=>{const r=deptRate(i);if(r<=0)return;const x=v*r/tot;if(stAuto(i))S.money+=x;else P[i]+=x;});}
/* an order payment lands at Shipping (or the last open station) */
function stPay(v){let i=-1;if(S.lv[4]>0)i=4;else for(let k=4;k>=0;k--)if(S.lv[k]>0){i=k;break;}if(i<0||stAuto(i)){gain(v);return;}S.life+=v;S.earned+=v;stPile()[i]+=v;
  toast(LL('Payment is waiting at ','Sipariş parası ')+dName(i)+LL('. Collect it!',' istasyonunda bekliyor. Topla!'));}
const ST_COAT=['#e0342b','#2f9e5b','#2b6cb0','#8a6a4a','#f08a24','#7b3fa0','#d4a017','#3b2416'];
function stPerson(k,still){const e=EMPS[k],hd=face(e.f,44).replace('<circle cy="-3" r="23" fill="#ffe6b8"/>',''),c=ST_COAT[k];
  return `<ellipse cx="0" cy="36" rx="20" ry="4" fill="#000" opacity=".2"/><g ${still?'':'class="snwk"'}><rect x="-11" y="18" width="9" height="16" rx="3" fill="#2b2b38"/><rect x="2" y="18" width="9" height="16" rx="3" fill="#2b2b38"/><ellipse cx="-7" cy="35" rx="7" ry="3" fill="#1b1b1b"/><ellipse cx="7" cy="35" rx="7" ry="3" fill="#1b1b1b"/><rect x="-17" y="-10" width="34" height="34" rx="12" fill="${c}"/><path d="M-6 -10 h12 l-6 14z" fill="#fff" opacity=".9"/><rect x="-21" y="-4" width="8" height="20" rx="4" fill="${c}"/><rect x="13" y="-4" width="8" height="20" rx="4" fill="${c}"/><circle cx="-17" cy="17" r="5" fill="${e.f.s}"/><circle cx="17" cy="17" r="5" fill="${e.f.s}"/><g transform="translate(-22,-54)">${hd}</g></g>`;}
function stBills(){return stBillsI();}
function stBot(){return `<g transform="translate(162,170)"><ellipse cy="2" rx="20" ry="4" fill="#000" opacity=".2"/><rect x="-16" y="-26" width="32" height="24" rx="5" fill="#ffc23d"/><rect x="-11" y="-21" width="22" height="9" rx="2" fill="#24323c"/><circle class="snsp" cx="-5" cy="-16.5" r="2" fill="#7dff7a"/><circle class="snsp" cx="5" cy="-16.5" r="2" fill="#7dff7a"/><rect x="-3" y="-34" width="6" height="8" fill="#8d9399"/><circle cy="-36" r="3" fill="#e0342b"/><circle cx="-10" cy="0" r="4" fill="#33363a"/><circle cx="10" cy="0" r="4" fill="#33363a"/></g>`;}
function stBillsI(){return `<svg viewBox="0 0 110 70" width="96" height="61">${[0,1,2,3,4].map(k=>`<g transform="translate(6,${48-k*9})"><rect width="98" height="20" rx="3" fill="${k%2?'#3fae3a':'#4cc043'}" stroke="#1f6b1a" stroke-width="2"/><circle cx="49" cy="10" r="6" fill="#d9ffcf"/><text x="49" y="14" font-size="10" font-weight="900" text-anchor="middle" fill="#1f6b1a">₺</text></g>`).join('')}</svg>`;}
const stOrdProp=()=>`<g transform="translate(196,184) scale(.62)"><ellipse cx="22" cy="2" rx="30" ry="4" fill="#000" opacity=".2"/><rect x="-6" y="-6" width="56" height="6" fill="#a77b4f"/><rect x="-6" y="0" width="8" height="4" fill="#7a5a3a"/><rect x="18" y="0" width="8" height="4" fill="#7a5a3a"/><rect x="42" y="0" width="8" height="4" fill="#7a5a3a"/><g class="snwk" transform="translate(2,-6) scale(.5)">${PUMP}</g><rect x="36" y="-34" width="2" height="28" fill="#333"/><path d="M38 -34 h14 l-4 5 l4 5 h-14z" fill="#e0342b"/></g>`;
function stScene(i){const l=S.lv[i];return `<svg class="snsc" viewBox="0 0 390 190" preserveAspectRatio="xMidYMax meet">${stProps(i,l)}${S.emp[ST_EMP[i]]?`<g transform="translate(${ST_X[i]},146)">${stPerson(ST_EMP[i])}</g>`:stAuto(i)?stBot():''}${ordBusy()?stOrdProp():''}${nyOn()?NYST:''}</svg>`;}
function stOffice(){const g=S.emp[3],b=S.emp[7];if(!g&&!b)return '';const nm=k=>(LANG==='tr'?(TRD[EMPS[k].n]||EMPS[k].n):EMPS[k].n);
  const desk=(x,k,extra)=>`<g transform="translate(${x},0)"><g transform="translate(40,74)">${stPerson(k,true)}</g><ellipse cx="40" cy="112" rx="52" ry="5" fill="#000" opacity=".2"/><rect x="-6" y="84" width="92" height="8" rx="2" fill="#b98a57"/><rect x="-2" y="92" width="84" height="20" fill="#8a6238"/><rect x="2" y="96" width="24" height="12" rx="2" fill="#7a5530"/>${extra}</g>`;
  return `<div class="sn ofc" style="--wc:#cfc2b1"><div class="snw"></div><div class="snf"></div><svg class="snsc" viewBox="0 0 390 120" preserveAspectRatio="xMidYMax meet">
  <rect x="150" y="10" width="90" height="50" rx="3" fill="#4a3a2e"/><rect x="155" y="15" width="80" height="40" fill="#cfe4ea"/><g stroke="#fff" stroke-width="3" opacity=".7">${[21,28,35,42,49].map(y=>`<path d="M155 ${y} h80"/>`).join('')}</g>
  <rect x="268" y="14" width="34" height="42" rx="2" fill="#fff" stroke="#4a3a2e" stroke-width="2"/><path d="M274 44 l6 -10 l6 5 l8 -16" stroke="#2f9e5b" stroke-width="2.5" fill="none"/>
  <g transform="translate(330,16)"><rect width="40" height="44" rx="2" fill="#6e5a46"/>${[0,1,2].map(r=>`<g transform="translate(3,${4+r*13})">${['#7b2e22','#2f3e6e','#1f6f6a','#d4a017','#7b2e22'].map((c,k)=>`<rect x="${k*7}" width="6" height="10" fill="${c}"/>`).join('')}</g>`).join('')}</g>
  ${g?desk(46,3,`<rect x="50" y="70" width="26" height="14" rx="2" fill="#e9e4da" stroke="#555" stroke-width="1"/><rect x="53" y="72" width="20" height="5" fill="#9fe0b0"/><g fill="#555">${[0,1,2,3].map(k=>`<rect x="${54+k*5}" y="79" width="3" height="3"/>`).join('')}</g><rect x="2" y="78" width="18" height="6" fill="#fff"/><rect x="4" y="75" width="18" height="6" fill="#f3f3f3"/>`):''}
  ${b?desk(250,7,`<rect x="52" y="68" width="10" height="16" fill="#7b2e22"/><rect x="62" y="70" width="9" height="14" fill="#2f3e6e"/><rect x="71" y="66" width="9" height="18" fill="#1f6f6a"/><rect x="2" y="80" width="26" height="4" fill="#fff"/><path d="M6 80 l14 -8" stroke="#2b1d14" stroke-width="2"/>`):''}
  </svg><div class="snpt ofp"><span style="background:#1f6f6a"></span>${LL('Office','Ofis')}<small>${[g?nm(3):'',b?nm(7):''].filter(Boolean).join(' · ')}</small></div></div>`;}
function stHtml(){stPile();return stOffice()+DEPTS.map((d,i)=>{const l=S.lv[i],lock=i>0&&S.lv[i-1]===0&&l===0,k=ST_EMP[i],en=EMPS[k].n.split(' ').pop(),nm=nextMile(l),pv=l>=300?Math.floor(l/100)*100:[0,25,50,100,200,300].filter(x=>x<=l).pop();
  if(l===0)return `<div class="sn off" data-di="${i}" style="--wc:${ST_WALL[i]}"><div class="snw"></div><div class="snf"></div><div class="snlk"><h3>${dName(i)}</h3><p>${LANG==='tr'?(TRD[d.d]||d.d):d.d}</p><button class="snop" data-buy="${i}" ${lock?'data-lock="1"':''}>${lock?LL('Open ','Önce ')+dName(i-1)+LL(' first',''):LL('Open · ','Aç · ')+fmtM(cost(i,1))}</button></div></div>`;
  return `<div class="sn" data-di="${i}" style="--wc:${ST_WALL[i]}"><div class="snw"></div><div class="snf"></div><div class="snsx" id="snsc${i}" ${i===0?'data-tapst="1"':''}>${stScene(i)}</div>${i===0?'<button class="sntap" data-tapst="1">👆 '+LL('Tap: build pump','Dokun: pompa üret')+'</button>':''}
  ${stAuto(i)?'':`<button class="snhr" data-ac="${i}">${LL('Auto-collect','Otomatik topla')}<br>${fmtM(acCost(i))}</button>`}
  <div class="snpv" id="snpv${i}"></div>
  <div class="snms"><i style="width:${nm?(l-pv)/(nm-pv)*100:100}%"></i><span>${nm?l+'/'+nm:LL('max speed','tam hız')}</span></div>
  <button class="snup" data-buy="${i}"><b>+${nOf(i)}</b><span>${buyLab(i)}</span></button>
  <button class="snpl" data-pile="${i}" id="snpl${i}">${stBills()}<b></b></button>
  <div class="snpt"><span style="background:${d.col}"></span>${dName(i)}${S.brk&&S.brk.i===i?' <em class="brk">'+LL('Broken','Arızalı')+'</em>':''}<small>${LL('Lv ','Sv ')+l}</small></div>
  <div class="sncy" id="sncy${i}"><i></i><u>⟳</u><b></b><em></em></div></div>`;}).join('');}
let stSig='';
function stUI(){if(tab!=='d'||dSub!=='dep')return;stPile();document.querySelectorAll('#list [data-ac]').forEach(b=>{b.disabled=S.money<acCost(+b.dataset.ac);});const t=performance.now()/1000,busy=ordBusy(),o=S.order;
  DEPTS.forEach((d,i)=>{if(S.lv[i]<1)return;const cy=$('sncy'+i);if(!cy)return;const T=stCycT(i),f=(t%T)/T,m=stMoney(i);
    cy.classList.toggle('auto',stAuto(i));cy.classList.toggle('ord',busy);
    if(busy){const pc=Math.min(100,o.done/o.need*100);cy.querySelector('i').style.width=pc+'%';cy.querySelector('b').textContent=LL('Order ','Sipariş ')+(LANG==='tr'?'%'+Math.floor(pc):Math.floor(pc)+'%');cy.querySelector('em').textContent=fmt(deptRate(i)*effMul('prod')*achMul())+LL(' work/s',' iş/sn');}
    else{cy.querySelector('i').style.width=(T<.3?100:f*100)+'%';cy.querySelector('b').textContent=T<.3?LL('fast!','hızlı!'):Math.max(1,Math.ceil((1-f)*T))+LL(' s',' sn');cy.querySelector('em').textContent=fmtM(m*T);}
    const pl=$('snpl'+i),v=S.pile[i];pl.classList.toggle('on',v>0.5);if(v>0.5){const s=fmtM(v),b=pl.querySelector('b');if(b.textContent!==s)b.textContent=s;}
    const pv=$('snpv'+i);let h='';if(busy){const w=o.need-o.done,r1=rate(),nn=nOf(i);S.lv[i]+=nn;const r2=rate();S.lv[i]-=nn;const a1=r1>.001?secs(w/r1):'—',a2=secs(w/r2);h=a1===a2?'':LL('Finish ','Bitiş ')+a1+' → '+a2;if(LANG==='tr')h=h.replace(/ s\b/g,' sn');}if(pv.textContent!==h)pv.textContent=h;});
  const sig=DEPTS.map((_,i)=>S.lv[i]+':'+stAuto(i)+':'+[10,25,50,100].filter(x=>S.lv[i]>=x).length).join()+mult+LANG+(busy?1:0);if(sig!==stSig){stSig=sig;DEPTS.forEach((_,i)=>{const e=$('snsc'+i);if(e)e.innerHTML=stScene(i);});}}
function stCollect(i,b){stPile();const v=S.pile[i];if(v<=0)return;S.pile[i]=0;S.colN=(S.colN||0)+1;S.money+=v;sfx('buy');if(b){const r=b.getBoundingClientRect();stFly('+'+fmtM(v),r.left+r.width/2,r.top);}updateUI&&updateUI();save();}
function stCollectAll(b){stPile();let v=0;for(let i=0;i<6;i++)if(S.pile[i]>0){v+=S.pile[i];S.pile[i]=0;S.colN=(S.colN||0)+1;}if(v<=0)return;S.money+=v;sfx('win',15);if(b){const r=b.getBoundingClientRect();stFly('+'+fmtM(v),r.left+r.width/2,r.top);}updateUI&&updateUI();pileUI();save();}
function stFly(t,x,y){const d=document.createElement('div');d.className='snfly';d.textContent=t;d.style.left=Math.max(4,x-40)+'px';d.style.top=(y-10)+'px';document.body.appendChild(d);setTimeout(()=>d.remove(),1000);}
let pileSig='';
function pileUI(){const b=$('pillC');if(!b)return;const v=stTot(),on=v>=1;if(on&&!S.pileTip){S.pileTip=1;b.classList.add('first');}if(!on)b.classList.remove('first');document.body.classList.toggle('hasPill',on);
  const P=S.pile;let mv=0;for(let i=0;i<6;i++)if(P[i]>0&&stAuto(i)){mv+=P[i];P[i]=0;}if(mv>0){S.money+=mv;return pileUI();}const sig=on?fmtM(v)+LANG:'';if(sig===pileSig)return;pileSig=sig;b.classList.toggle('on',on);if(on)b.innerHTML='<i>₺</i>'+LL('Collect ','Topla ')+fmtM(v)+(b.classList.contains('first')?'<small>'+LL('money waiting at the stations','istasyonlarda bekleyen para')+'</small>':'');}
/* station art */
function stProps(i,l){const L=[],sh=(x,y,rx)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="4.5" fill="#000" opacity=".2"/>`,T=a=>l>=a,G='#2f9e5b',GD='#1f6e40',M1='#5f6b73',M2='#47525a',M3='#c9d2d8',Y='#ffc23d',R='#e0342b';
 const crate=(x,y,w,h,c,d)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><rect x="${x+w-5}" y="${y}" width="5" height="${h}" fill="${d}"/><rect x="${x}" y="${y}" width="${w}" height="3" fill="#fff" opacity=".18"/>`;
 const pump=(x,y,s,red)=>`<g transform="translate(${x},${y}) scale(${s})">${red?PUMP.split('#2f9e5b').join(R).split('#1f6e40').join('#9c1f18').split('#7fd6a1').join('#ffb0aa'):PUMP}</g>`;
 if(i===0){
  L.push(`<rect x="50" y="0" width="20" height="74" fill="#3a3d41"/><rect x="46" y="18" width="28" height="5" fill="#2b2d30"/><rect x="126" y="24" width="48" height="36" rx="3" fill="#2b1a14"/><rect x="130" y="28" width="18" height="28" fill="#ffb35a" opacity=".5"/><rect x="152" y="28" width="18" height="28" fill="#ffb35a" opacity=".35"/>
   ${sh(58,168,50)}<path d="M14 166 V86 q0 -14 14 -14 h60 q14 0 14 14 V166z" fill="#5a5f65"/><path d="M88 72 q14 0 14 14 V166 h-14z" fill="#474b50"/><rect x="14" y="154" width="88" height="12" fill="#33363a"/><rect x="20" y="78" width="60" height="4" rx="2" fill="#fff" opacity=".15"/>
   <path d="M30 146 v-28 q0 -18 26 -18 q26 0 26 18 v28z" fill="#1d1510"/><path class="snsp" d="M35 146 v-26 q0 -14 21 -14 q21 0 21 14 v26z" fill="#ff7a1a"/><path class="snsp" d="M44 146 v-18 q0 -9 12 -9 q12 0 12 9 v18z" fill="#ffd23d"/><rect x="26" y="146" width="60" height="5" rx="2" fill="#2b2d30"/>
   <g fill="#8d9399">${[22,94].map(x=>[90,110,130].map(y=>`<circle cx="${x}" cy="${y}" r="1.8"/>`).join('')).join('')}</g>`);
  if(T(10))L.push(`${sh(232,170,34)}${crate(204,146,56,22,'#8a6a4a','#6e5338')}<rect x="204" y="156" width="56" height="2" fill="#5a4330"/><ellipse class="snsp" cx="232" cy="146" rx="9" ry="3" fill="#ffb020"/><g transform="translate(232,112) rotate(18)"><path d="M-13 -12 h26 l-4 22 h-18z" fill="#6e7378"/><ellipse cy="-12" rx="13" ry="4" fill="#ffb020"/><rect x="13" y="-6" width="12" height="3" fill="#33363a"/></g><path class="snsp" d="M238 124 q2 10 -4 20" stroke="#ffd23d" stroke-width="3" fill="none" stroke-linecap="round"/>`);
  if(T(25))L.push(`<rect x="100" y="6" width="290" height="9" fill="${Y}"/><g fill="#2b1d14">${[0,1,2,3,4,5,6,7,8,9].map(k=>`<path d="M${108+k*30} 6 h9 l-7 9 h-9z"/>`).join('')}</g><rect x="296" y="13" width="20" height="9" rx="2" fill="#33363a"/><path d="M306 22 v38" stroke="#222" stroke-width="2"/><path d="M306 60 q7 4 0 9" stroke="#888" stroke-width="3" fill="none"/><g transform="translate(306,84)"><circle r="14" fill="#8d9399"/><circle r="6" fill="#5a5f65"/><rect x="10" y="-5" width="12" height="10" fill="#8d9399"/></g>`);
  if(T(50))L.push(`${sh(336,170,40)}<rect x="300" y="118" width="4" height="50" fill="${M2}"/><rect x="370" y="118" width="4" height="50" fill="${M2}"/><rect x="298" y="140" width="78" height="4" fill="${M1}"/><rect x="298" y="164" width="78" height="4" fill="${M1}"/>${[312,336,360].map(x=>`<circle cx="${x}" cy="131" r="8" fill="#8d9399"/><circle cx="${x}" cy="131" r="3" fill="#5a5f65"/><circle cx="${x}" cy="155" r="8" fill="#7d8389"/><circle cx="${x}" cy="155" r="3" fill="#5a5f65"/>`).join('')}`);
  if(T(100))L.push(`<rect x="186" y="28" width="30" height="50" rx="3" fill="#d8d2c8"/><rect x="190" y="32" width="22" height="12" fill="#1d1510"/>${[0,1,2].map(k=>`<circle class="snsp" cx="${194+k*7}" cy="52" r="2.5" fill="${[G,Y,R][k]}"/>`).join('')}<rect x="192" y="60" width="18" height="3" fill="#888"/>`);}
 if(i===1){
  L.push(`<rect x="18" y="20" width="96" height="44" rx="3" fill="#6e5a46"/><g stroke="#c9d2d8" stroke-width="3" stroke-linecap="round" fill="none"><path d="M30 30 v22 M26 30 h8"/><path d="M48 28 l0 24 M44 50 h8"/><circle cx="68" cy="34" r="5"/><path d="M68 39 v14"/><path d="M88 28 v26 M84 30 l8 6"/></g><rect x="100" y="26" width="8" height="30" rx="2" fill="${R}"/>
   ${sh(74,170,64)}<rect x="20" y="148" width="16" height="20" fill="${M2}"/><rect x="112" y="148" width="16" height="20" fill="${M2}"/><rect x="12" y="136" width="124" height="14" rx="3" fill="${M1}"/><rect x="12" y="136" width="124" height="3" fill="#fff" opacity=".2"/>
   <rect x="12" y="98" width="38" height="40" rx="5" fill="#6d7a83"/><rect x="18" y="104" width="14" height="10" rx="2" fill="#24323c"/><circle cx="40" cy="108" r="3" fill="${G}" class="snsp"/><circle cx="24" cy="126" r="5" fill="${M2}"/>
   <g class="snrot"><circle cx="60" cy="118" r="11" fill="${M3}" stroke="${M2}" stroke-width="2"/><path d="M60 108 v20 M50 118 h20" stroke="${M2}" stroke-width="3"/></g><rect x="70" y="113" width="40" height="10" rx="2" fill="#b8c2c9"/><rect x="70" y="113" width="40" height="3" fill="#fff" opacity=".5"/>
   <rect x="84" y="124" width="22" height="12" rx="2" fill="${Y}"/><path d="M95 124 v-4" stroke="#333" stroke-width="3"/><rect x="114" y="106" width="16" height="30" rx="3" fill="#6d7a83"/><path d="M110 118 h6" stroke="${M3}" stroke-width="4"/>
   <g class="snsp" fill="${Y}"><circle cx="92" cy="112" r="1.5"/><circle cx="98" cy="108" r="1.2"/><circle cx="88" cy="106" r="1"/></g>`);
  if(T(10))L.push(`${sh(238,170,44)}<rect x="198" y="80" width="80" height="88" rx="7" fill="#e9e4da"/><rect x="266" y="80" width="12" height="88" rx="4" fill="#cfc8ba"/><rect x="198" y="158" width="80" height="10" fill="#b9b1a2"/><rect x="206" y="92" width="42" height="40" rx="4" fill="#24323c"/><rect x="224" y="94" width="6" height="16" fill="${M3}"/><path class="snrot" d="M222 112 h10 l-5 8z" fill="${Y}"/><rect x="214" y="124" width="26" height="5" fill="#8d9399"/><path class="snsp" d="M221 112 l-6 10 M233 112 l6 10" stroke="#7dd3fc" stroke-width="1.5"/><rect x="206" y="92" width="42" height="6" fill="#fff" opacity=".12"/>
   <rect x="252" y="92" width="12" height="34" rx="2" fill="#2f3e6e"/><rect x="254" y="95" width="8" height="10" fill="#7dd3fc"/>${[0,1,2].map(k=>`<circle cx="258" cy="${110+k*5}" r="1.6" fill="${[G,Y,R][k]}"/>`).join('')}<rect x="232" y="72" width="6" height="8" fill="#555"/><circle class="snsp" cx="235" cy="70" r="4" fill="${G}"/>`);
  if(T(25))L.push(`${sh(322,170,26)}<rect x="300" y="126" width="44" height="42" rx="3" fill="${R}"/><rect x="338" y="126" width="6" height="42" fill="#a3241d"/>${[0,1,2].map(k=>`<rect x="304" y="${131+k*12}" width="32" height="9" rx="1.5" fill="#b92a22"/><rect x="314" y="${134+k*12}" width="12" height="2.5" rx="1" fill="${M3}"/>`).join('')}<circle cx="312" cy="120" r="7" fill="${M3}" stroke="${M2}" stroke-width="2"/><circle cx="330" cy="120" r="7" fill="${M3}" stroke="${M2}" stroke-width="2"/>`);
  if(T(50))L.push(`${sh(368,170,18)}<rect x="352" y="144" width="32" height="24" fill="#3a3d41"/><rect x="350" y="138" width="36" height="7" fill="#22252a"/><rect x="354" y="100" width="4" height="40" fill="${M3}"/><rect x="378" y="100" width="4" height="40" fill="${M3}"/><rect x="352" y="98" width="32" height="6" fill="${M1}"/><rect x="366" y="104" width="4" height="22" fill="${R}"/><circle cx="368" cy="128" r="2.5" fill="${R}"/>`);
  if(T(100))L.push(`<g transform="translate(290,60)"><rect x="-6" y="0" width="12" height="8" fill="${M2}"/><path d="M0 0 l-14 -22 l20 -16" stroke="#f08a24" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-14" cy="-22" r="5" fill="${M2}"/><path d="M6 -38 l8 -2 M6 -38 l6 6" stroke="${M2}" stroke-width="3" stroke-linecap="round"/></g>`);}
 if(i===2){
  L.push(`<rect x="22" y="22" width="60" height="40" rx="3" fill="#fff"/><g fill="${G}">${[0,1,2].map(k=>`<rect x="${28+k*17}" y="28" width="12" height="12" rx="2" opacity="${1-k*.25}"/>`).join('')}</g><g fill="${Y}">${[0,1,2].map(k=>`<rect x="${28+k*17}" y="44" width="12" height="12" rx="2" opacity="${.5+k*.25}"/>`).join('')}</g><circle cx="112" cy="40" r="14" fill="#fff" stroke="#2b1d14" stroke-width="3"/><path d="M112 40 v-8 M112 40 h6" stroke="#2b1d14" stroke-width="2.5" stroke-linecap="round"/>
   ${sh(74,172,68)}<rect x="16" y="148" width="8" height="22" fill="${M2}"/><rect x="66" y="148" width="8" height="22" fill="${M2}"/><rect x="122" y="148" width="8" height="22" fill="${M2}"/><rect x="6" y="136" width="136" height="13" rx="6" fill="#2e2e2e"/><path class="snbelt" d="M14 139.5 h120" stroke="#555" stroke-width="3" stroke-dasharray="6 6"/>${[16,40,64,88,112,132].map(x=>`<circle cx="${x}" cy="143" r="4.5" fill="#8d9399"/>`).join('')}
   ${pump(18,136,.48)}<g transform="translate(86,136)"><rect x="0" y="-22" width="34" height="20" rx="5" fill="#4a4f55"/><g stroke="#33363a" stroke-width="2">${[6,12,18,24].map(x=>`<path d="M${x} -20 v16"/>`).join('')}</g><rect x="34" y="-15" width="8" height="6" fill="${M3}"/><rect x="2" y="-2" width="30" height="3" fill="#333"/></g>`);
  if(T(10))L.push(`${sh(236,172,42)}<rect x="200" y="134" width="6" height="36" fill="#7a5a3a"/><rect x="266" y="134" width="6" height="36" fill="#7a5a3a"/><rect x="196" y="128" width="80" height="8" rx="2" fill="#b98a57"/><rect x="204" y="146" width="64" height="4" fill="#8a6238"/><rect x="204" y="112" width="20" height="16" rx="2" fill="${M1}"/><rect x="208" y="106" width="12" height="8" fill="${M2}"/><path d="M224 120 h8" stroke="#333" stroke-width="3"/><rect x="238" y="114" width="30" height="14" rx="2" fill="${R}"/><rect x="246" y="110" width="14" height="5" rx="2" fill="#a3241d"/><rect x="250" y="119" width="6" height="3" fill="${Y}"/>`);
  if(T(25))L.push(`<rect x="150" y="6" width="130" height="6" fill="${M2}"/><rect x="226" y="10" width="16" height="8" rx="2" fill="${Y}"/><path d="M234 18 q6 14 0 28 q-6 14 0 26" stroke="#222" stroke-width="2" fill="none"/><g transform="translate(234,74)"><rect x="-5" y="0" width="10" height="20" rx="3" fill="${Y}"/><rect x="-3" y="20" width="6" height="10" fill="#333"/><rect x="5" y="4" width="10" height="5" fill="#333"/></g>`);
  if(T(50))L.push(`<rect x="298" y="34" width="84" height="5" fill="${M2}"/><rect x="298" y="64" width="84" height="5" fill="${M2}"/><rect x="298" y="20" width="4" height="74" fill="${M2}"/><rect x="378" y="20" width="4" height="74" fill="${M2}"/>${[[306,'#2b6cb0'],[326,Y],[346,R],[366,G]].map(([x,c],k)=>`<rect x="${x-2}" y="${k%2?22:25}" width="16" height="${k%2?12:9}" rx="1" fill="${c}"/><rect x="${x-2}" y="${k%2?52:49}" width="16" height="${k%2?12:15}" rx="1" fill="${c}" opacity=".85"/>`).join('')}`);
  if(T(100))L.push(`${sh(336,172,22)}<g transform="translate(336,168)"><rect x="-14" y="-10" width="28" height="10" rx="2" fill="${M2}"/><path d="M0 -10 l-12 -30 l26 -14" stroke="#f08a24" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-12" cy="-40" r="6" fill="${M2}"/><path class="snwk" d="M14 -54 l10 2 M14 -54 l8 -8" stroke="${M2}" stroke-width="3.5" stroke-linecap="round"/></g>`);}
 if(i===3){
  L.push(`<rect x="0" y="34" width="210" height="9" fill="#3d7fbf"/><rect x="0" y="34" width="210" height="2.5" fill="#fff" opacity=".3"/>${[40,110,180].map(x=>`<rect x="${x}" y="31" width="5" height="15" fill="#2a5d8f"/>`).join('')}
   ${sh(36,170,28)}<rect x="10" y="80" width="50" height="88" rx="12" fill="#3d7fbf"/><rect x="48" y="80" width="12" height="88" rx="6" fill="#2f659b"/><rect x="16" y="86" width="6" height="60" rx="3" fill="#fff" opacity=".25"/><rect x="28" y="96" width="12" height="52" rx="3" fill="#0f2a44"/><rect class="snwk" x="29.5" y="114" width="9" height="33" rx="2" fill="#7dd3fc"/><rect x="30" y="43" width="9" height="38" fill="#3d7fbf"/>
   ${sh(100,170,36)}<rect x="66" y="162" width="72" height="6" fill="#33363a"/>${pump(70,162,.6)}<path d="M60 150 h14" stroke="#8d9399" stroke-width="7"/><rect x="109" y="96" width="8" height="38" fill="#8d9399"/><rect x="105" y="112" width="16" height="6" fill="#5a5f65"/><circle cx="130" cy="115" r="5" fill="none" stroke="${R}" stroke-width="3"/><path d="M121 115 h5" stroke="#5a5f65" stroke-width="3"/>
   <circle cx="113" cy="84" r="15" fill="#fff" stroke="#2b1d14" stroke-width="3"/><g stroke="#2b1d14" stroke-width="1.5">${[-60,-30,0,30,60].map(a=>`<path d="M113 72 v3" transform="rotate(${a} 113 84)"/>`).join('')}</g><path d="M106 92 a10 10 0 0 1 2 -14" stroke="${G}" stroke-width="2.5" fill="none"/><path class="snnd" d="M113 84 v-10" stroke="${R}" stroke-width="2.5" stroke-linecap="round"/><circle cx="113" cy="84" r="2.5" fill="#2b1d14"/>`);
  if(T(10))L.push(`${sh(236,170,40)}<path d="M200 168 v-36 l8 -22 h56 l8 22 v36z" fill="#d8d2c8"/><path d="M264 110 l8 22 v36 h-8z" fill="#bdb5a6"/><rect x="212" y="84" width="48" height="30" rx="3" fill="#1d1510"/><path d="M217 92 q14 -2 22 6 q8 8 16 12" stroke="#7dff7a" stroke-width="2" fill="none"/><path d="M217 109 h38 M217 109 v-20" stroke="#4d6" stroke-width="1" opacity=".6"/><circle class="snsp" cx="236" cy="98" r="2.5" fill="${Y}"/>${[0,1,2,3].map(k=>`<circle class="${k%2?'snsp':''}" cx="${212+k*14}" cy="124" r="3.5" fill="${[G,Y,R,'#7dd3fc'][k]}"/>`).join('')}<rect x="210" y="136" width="52" height="5" rx="2" fill="#8d9399"/>`);
  if(T(25))L.push(`<rect x="286" y="60" width="96" height="9" fill="#8d9399"/><rect x="286" y="60" width="96" height="2.5" fill="#fff" opacity=".35"/><rect x="318" y="52" width="26" height="25" rx="4" fill="#2f3e6e"/><rect x="322" y="57" width="18" height="9" fill="#7dd3fc"/><rect x="296" y="56" width="5" height="17" fill="#5a5f65"/><rect x="366" y="56" width="5" height="17" fill="#5a5f65"/><circle cx="372" cy="42" r="10" fill="#fff" stroke="#2b1d14" stroke-width="2.5"/><path class="snnd" d="M372 42 v-7" stroke="${R}" stroke-width="2" stroke-linecap="round"/><rect x="370" y="52" width="4" height="8" fill="#5a5f65"/>`);
  if(T(50))L.push(`${sh(338,172,40)}<rect x="300" y="160" width="78" height="8" rx="2" fill="#33363a"/>${pump(304,160,.62,1)}<rect x="356" y="110" width="20" height="50" rx="3" fill="${R}"/><rect x="359" y="114" width="14" height="10" fill="#1d1510"/><circle class="snsp" cx="366" cy="132" r="3" fill="${G}"/>`);
  if(T(100))L.push(`<rect x="128" y="50" width="62" height="36" rx="3" fill="#1d1510" stroke="#555" stroke-width="2"/><g stroke="#7dd3fc" stroke-width="2" fill="none"><path d="M134 78 l10 -8 l8 4 l10 -14 l10 6 l10 -10"/></g><path class="snsp" d="M134 58 h20" stroke="${G}" stroke-width="3"/>`);}
 if(i===4){
  L.push(`<rect x="8" y="12" width="126" height="84" rx="3" fill="#1b2633"/><rect x="8" y="12" width="126" height="16" fill="#8d9399"/><g stroke="#6e7378" stroke-width="1.5">${[16,20,24].map(y=>`<path d="M8 ${y} h126"/>`).join('')}</g><rect x="4" y="12" width="5" height="84" fill="${Y}"/><rect x="133" y="12" width="5" height="84" fill="${Y}"/>
   <rect x="24" y="36" width="94" height="60" fill="#e9e4da"/><rect x="24" y="36" width="94" height="5" fill="#fff"/><path d="M71 36 v60" stroke="#bdb5a6" stroke-width="2"/><rect x="66" y="62" width="4" height="10" fill="#555"/><rect x="72" y="62" width="4" height="10" fill="#555"/><rect x="46" y="44" width="50" height="14" rx="2" fill="#fff"/><text x="71" y="55" font-size="11" font-weight="900" fill="${G}" text-anchor="middle">PUMPZ</text><rect x="24" y="90" width="94" height="6" fill="#33363a"/><rect x="28" y="84" width="10" height="5" fill="${R}"/><rect x="104" y="84" width="10" height="5" fill="${R}"/>
   ${sh(60,172,56)}<rect x="10" y="162" width="100" height="6" fill="#a77b4f"/><rect x="12" y="168" width="10" height="4" fill="#7a5a3a"/><rect x="55" y="168" width="10" height="4" fill="#7a5a3a"/><rect x="98" y="168" width="10" height="4" fill="#7a5a3a"/>${crate(14,134,44,28,'#c9a26b','#a98452')}${crate(62,134,44,28,'#d9b27b','#b38d58')}${crate(36,108,44,26,'#c9a26b','#a98452')}<g fill="${G}"><rect x="14" y="146" width="44" height="4"/><rect x="62" y="146" width="44" height="4"/><rect x="36" y="119" width="44" height="4"/></g>`);
  if(T(10))L.push(`${sh(238,172,42)}<g class="snwk"><rect x="204" y="130" width="52" height="28" rx="5" fill="${Y}"/><rect x="246" y="130" width="10" height="28" rx="4" fill="#d99d1f"/><path d="M212 130 v-26 h30 v26" stroke="#2b1d14" stroke-width="4" fill="none"/><rect x="216" y="112" width="20" height="14" fill="#24323c" opacity=".5"/><rect x="258" y="96" width="5" height="66" fill="#33363a"/><rect x="262" y="150" width="24" height="4" fill="#33363a"/>${crate(264,130,22,20,'#d9b27b','#b38d58')}</g><circle cx="216" cy="162" r="9" fill="#1b1b1b"/><circle cx="216" cy="162" r="3.5" fill="#8d9399"/><circle cx="246" cy="162" r="9" fill="#1b1b1b"/><circle cx="246" cy="162" r="3.5" fill="#8d9399"/>`);
  if(T(25))L.push(`<rect x="300" y="24" width="5" height="146" fill="#2b6cb0"/><rect x="378" y="24" width="5" height="146" fill="#2b6cb0"/>${[58,98,138].map(y=>`<rect x="298" y="${y}" width="88" height="5" fill="#f08a24"/>`).join('')}${crate(308,36,30,22,'#c9a26b','#a98452')}${crate(344,40,30,18,'#d9b27b','#b38d58')}${crate(308,78,30,20,'#d9b27b','#b38d58')}${crate(344,74,30,24,'#c9a26b','#a98452')}${crate(326,114,34,24,'#c9a26b','#a98452')}`);
  if(T(50))L.push(`<rect x="150" y="40" width="40" height="34" rx="3" fill="#fff" stroke="#2b1d14" stroke-width="2"/><g stroke="${G}" stroke-width="3" stroke-linecap="round"><path d="M157 50 h20 M157 58 h26 M157 66 h14"/></g><circle class="snsp" cx="184" cy="50" r="3" fill="${R}"/>`);
  if(T(100))L.push(`<rect x="142" y="100" width="30" height="5" fill="#2b6cb0"/>`);}
 if(i===5){
  L.push(`<rect x="12" y="12" width="150" height="72" rx="5" fill="#2b6cb0"/><rect x="12" y="12" width="150" height="72" rx="5" fill="none" stroke="#e9e4da" stroke-width="3"/><g fill="#5fbf6f"><path d="M26 30 q10 -8 22 -4 q6 6 -2 12 q-4 10 -10 16 q-6 -8 -8 -14z"/><path d="M40 56 q8 2 8 12 q-4 10 -8 6 q-4 -8 0 -18z"/><path d="M76 28 q10 -6 18 0 q0 8 -8 10 q-8 0 -10 -10z"/><path d="M80 44 q10 -2 14 6 q0 14 -8 22 q-8 -8 -6 -28z"/><path d="M102 26 q20 -8 40 2 q4 10 -8 14 q-10 6 -22 0 q-10 -4 -10 -16z"/><path d="M132 58 q10 -2 14 6 q-4 8 -12 6z"/></g><g fill="${R}">${[[36,36],[86,34],[88,58],[122,34],[138,62],[44,62]].map(([x,y],k)=>`<circle class="${k%2?'snsp':''}" cx="${x}" cy="${y}" r="3"/>`).join('')}</g><path d="M36 36 Q60 14 86 34 Q104 18 122 34 M88 58 Q112 70 138 62" stroke="#fff" stroke-width="1.2" stroke-dasharray="3 3" fill="none" opacity=".8"/>
   ${sh(70,172,62)}<rect x="14" y="134" width="118" height="8" rx="2" fill="#b98a57"/><rect x="18" y="142" width="110" height="28" fill="#8a6238"/><rect x="122" y="142" width="6" height="28" fill="#6e4d2b"/><rect x="24" y="148" width="34" height="16" rx="2" fill="#7a5530"/><rect x="62" y="104" width="46" height="28" rx="3" fill="#22252a"/><rect x="65" y="107" width="40" height="22" fill="#0f2a44"/><g fill="#7dd3fc">${[0,1,2,3,4].map(k=>`<rect x="${69+k*7}" y="${123-[6,10,8,14,12][k]}" width="4" height="${[6,10,8,14,12][k]}"/>`).join('')}</g><rect x="80" y="132" width="10" height="3" fill="#22252a"/><rect x="26" y="126" width="22" height="8" rx="3" fill="${R}"/><path d="M28 126 q9 -9 18 0" stroke="${R}" stroke-width="4" fill="none"/>`);
  if(T(10))L.push(`${[[206,R,'#fff'],[228,G,Y],[250,'#2b6cb0','#fff']].map(([x,c,d])=>`<ellipse cx="${x}" cy="170" rx="8" ry="2.5" fill="#000" opacity=".2"/><rect x="${x-1.5}" y="96" width="3" height="74" fill="${M3}"/><path class="snwk" d="M${x+1.5} 98 h20 v14 h-20z" fill="${c}"/><rect x="${x+1.5}" y="103" width="20" height="4" fill="${d}" opacity=".9"/><circle cx="${x}" cy="95" r="3" fill="${Y}"/>`).join('')}`);
  if(T(25))L.push(`<path d="M336 20 l-34 132 h68z" fill="#fff" opacity=".1"/><rect x="330" y="12" width="12" height="10" rx="2" fill="#22252a"/>${sh(336,172,34)}<rect x="306" y="150" width="60" height="20" rx="3" fill="#e9e4da"/><rect x="306" y="150" width="60" height="4" fill="#fff"/><rect x="358" y="150" width="8" height="20" fill="#cfc8ba"/>${pump(312,150,.55)}`);
  if(T(50))L.push(`<rect x="184" y="62" width="92" height="5" fill="#8a6238"/>${[196,220,244,266].map((x,k)=>`<g transform="translate(${x},62)"><path d="M-7 -20 h14 v6 q0 8 -7 9 q-7 -1 -7 -9z" fill="${k===1?M3:Y}"/><rect x="-1.5" y="-5" width="3" height="4" fill="${k===1?M3:Y}"/><rect x="-5" y="-2" width="10" height="2" fill="#6e4d2b"/></g>`).join('')}`);
  if(T(100))L.push(`${sh(284,172,12)}<rect x="282" y="140" width="4" height="30" fill="#6b5340"/><rect x="274" y="168" width="20" height="3" fill="#6b5340"/><g class="snwk"><circle cx="284" cy="126" r="15" fill="#2b9ad8"/><path d="M274 120 q6 4 4 10 M286 114 q8 4 2 12 q6 4 8 0" stroke="${G}" stroke-width="5" fill="none" stroke-linecap="round"/></g>`);}
 return L.join('');}

/* ---- Ms. Gülgün's episode chain ---- */
const EPN=11;
const epOn=()=>(S.done||0)>=1||S.lv[0]>=10;
const epDN=i=>dName(i),epEN=k=>LANG==='tr'?(TRD[EMPS[k].n]||EMPS[k].n):EMPS[k].n;
const campSum=()=>typeof CAMP==='undefined'?0:Object.keys(CAMP).reduce((a,k)=>a+cLv(k),0);
const EPT={
 lv:{ok:()=>epLvOk().length>0,mk:()=>{const o=epLvOk().length?epLvOk():DEPTS.map((_,i)=>i).filter(i=>S.lv[i]>0),i=o[Math.random()*o.length|0],l=S.lv[i],B=Math.max(income()*400,S.money*.15,cost(i,1));let k=1;while(k<40&&cost(i,k+1)<=B)k++;const nm=nextMile(l),v=nm&&nm-l<=k?nm:l+k;return {i,v,f:1,c:cost(i,v-l)};},abs:1,m:t=>S.lv[t.i],tx:t=>LL(DEPTS[t.i].n+' to level '+t.v,epDN(t.i)+' '+t.v+'. seviye')},
 open:{ok:()=>DEPTS.some((_,i)=>S.lv[i]===0&&(i===0||S.lv[i-1]>0)&&cost(i,1)<=Math.max(S.money,income()*900)),mk:()=>({i:DEPTS.findIndex((_,i)=>S.lv[i]===0&&(i===0||S.lv[i-1]>0)),v:1}),abs:1,m:t=>Math.min(1,S.lv[t.i]),tx:t=>LL('Open '+DEPTS[t.i].n,epDN(t.i)+' istasyonunu aç')},
 hire:{ok:()=>ST_EMP.some((k,i)=>S.lv[i]>0&&!S.emp[k]&&empCost(k)<=Math.max(S.money*2,income()*1200)),mk:()=>{const c=ST_EMP.map((k,i)=>[k,i]).filter(([k,i])=>S.lv[i]>0&&!S.emp[k]&&empCost(k)<=Math.max(S.money*2,income()*1200));const [e]=c[Math.random()*c.length|0];return {e,v:1};},abs:1,m:t=>S.emp[t.e]?1:0,tx:t=>LL('Hire '+EMPS[t.e].n,epEN(t.e)+' ekibe katılsın')},
 earn:{ok:()=>true,n:()=>{const v=Math.max(2000,income()*300),p=10**Math.floor(Math.log10(v));return Math.ceil(v/p)*p;},m:()=>S.life||0,mon:1,tx:t=>LL('Earn '+fmtM(t.n),fmtM(t.n)+' kazan')},
 coll:{ok:()=>DEPTS.some((_,i)=>S.lv[i]>0&&!stAuto(i)),n:()=>[5,8,10][Math.random()*3|0],m:()=>S.colN||0,tx:t=>LL('Collect money from stations '+t.n+' times','İstasyonlardan '+t.n+' kez para topla')},
 lb:{ok:()=>true,n:()=>[15,20,30][Math.random()*3|0],m:()=>S.lb||0,tx:t=>LL('Buy '+t.n+' station levels',t.n+' istasyon seviyesi al')},
 del:{ok:()=>true,n:()=>1+(Math.random()*2|0),m:()=>S.done||0,tx:t=>LL('Deliver '+t.n+' order'+(t.n>1?'s':'')+' on time',t.n+' siparişi zamanında teslim et')},
 tnd:{ok:()=>stageIdx()>=1&&S.tenderShown,n:()=>1,m:()=>S.refs||0,tx:()=>LL('Deliver a tender','Bir ihale teslim et')},
 win:{ok:()=>stageIdx()>=1&&S.tenderShown,n:()=>1,m:()=>S.tWon||0,tx:()=>LL('Win an open tender','Bir açık ihale kazan')},
 trd:{ok:()=>has('ipo'),n:()=>1,m:()=>S.trades||0,tx:()=>LL('Sell a stock with profit','Bir hisseyi kârla sat')},
 fair:{ok:()=>has('fair'),n:()=>1,m:()=>S.fairs||0,tx:()=>LL('Join a trade fair','Bir fuara katıl')},
 camp:{ok:()=>typeof campOn==='function'&&campOn(),n:()=>1,m:()=>campSum(),tx:()=>LL('Build or upgrade a campus building','Kampüste bir bina yap ya da büyüt')}};
const epBud=()=>Math.max(S.money*1.5,income()*900);
function epLvOk(){return DEPTS.map((_,i)=>i).filter(i=>S.lv[i]>0&&cost(i,1)<=epBud());}
function epSwap(t){const ks=Object.keys(EPT).filter(k=>k!=='lv'&&EPT[k].ok());const k=ks[Math.random()*ks.length|0]||'earn',q=EPT[k];for(const x in t)delete t[x];Object.assign(t,{k},q.abs?q.mk():{});epAct();epSig='';}
function epGen(){const L=[],cnt={};let last='';for(let j=0;j<EPN;j++){const ks=Object.keys(EPT).filter(k=>k!==last&&(cnt[k]||0)<(k==='lv'?3:k==='open'||k==='hire'?1:2)&&EPT[k].ok());const pref=j===0&&EPT.lv.ok()?'lv':ks[Math.random()*ks.length|0]||'earn';const k=pref;cnt[k]=(cnt[k]||0)+1;last=k;const q=EPT[k];L.push(Object.assign({k},q.abs?q.mk():{}));}
  S.epL=L;S.epI=0;epAct();}
function epAct(){const t=S.epL&&S.epL[S.epI];if(!t)return;const q=EPT[t.k];if(!q.abs){t.n=q.n();t.b=q.m(t);}else if(t.k==='lv'){if(q.ok())Object.assign(t,q.mk());else epSwap(t);}}
function epVal(t){const q=EPT[t.k];if(q.abs)return [Math.min(q.m(t),t.v),t.v];return [Math.max(0,Math.min(t.n,q.m(t)-t.b)),t.n];}
const epRew=t=>Math.max(500,income()*120,t&&t.k==='lv'&&t.c?t.c*.4:0);
function epTick(){if(!epOn())return;if(!S.ep)S.ep=1;if(!S.epL||!S.epL.length)epGen();if(S.gq)S.gq=null;
  const t=S.epL[S.epI];if(!t)return;if(t.k==='lv'){if(!t.f){Object.assign(t,EPT.lv.mk());epSig='';}if(S.lv[t.i]<t.v&&cost(t.i,t.v-S.lv[t.i])>epBud()*3){if(EPT.lv.ok()){Object.assign(t,EPT.lv.mk());epSig='';}else epSwap(t);}}const [a,b]=epVal(t);if(a<b)return;
  const r=epRew(t);gain(r);S.tdone=(S.tdone||0)+1;S.epI++;sfx('badge');epSig='';
  if(S.epI>=EPN){const e=S.ep;S.ep=e+1;S.inv=(S.inv||0)+1;S.epL=null;sfx('win',[30,50,30]);
    playEp(e);}
  else{epAct();toast(LL('Target done! +','Hedef tamam! +')+fmtM(r));}
  save();}
let epSig='';
function epUI(){const b=$('epBox');if(!b)return;const on=epOn()&&S.epL&&S.epL.length;if(!on){if(b.style.display!=='none')b.style.display='none';return;}if(b.style.display==='none')b.style.display='';
  const t=S.epL[S.epI],nx=S.epL[S.epI+1],[a,c]=t?epVal(t):[0,1],q=t&&EPT[t.k];
  const sig=[S.ep,S.epI,a,c,LANG].join('|');if(sig===epSig)return;epSig=sig;
  const card=(x,cur)=>{if(!x)return `<div class="epc nx empty">${LL('Last target!','Son hedef!')}</div>`;const Q=EPT[x.k],tx=Q.abs?Q.tx(x):Q.tx(Object.assign({},x,{n:x.n||Q.n()}));
    if(!cur)return `<div class="epc nx"><small>${LL('Next','Sıradaki')}</small><p>${tx}</p></div>`;
    return `<div class="epc"><p>${tx}</p><div class="epbar"><i style="width:${Math.min(100,a/c*100)}%"></i><em>${Q.mon?fmtM(a)+' / '+fmtM(c):a+' / '+c}</em></div><small>${LL('Reward ','Ödül ')}${fmtM(epRew(x))}</small></div>`;};
  b.innerHTML=`<div class="eph">${gSvg(34,54)}<div><b>${LL('Episode ','Bölüm ')+S.ep}</b><span>${LL("Ms. Gülgün's targets","Gülgün Hanım'ın hedefleri")}</span></div><span class="epn">${S.epI}/${EPN}</span></div>
  <div class="epch">${S.epL.map((_,k)=>`<i class="${k<S.epI?'ok':k===S.epI?'cur':''}">${k<S.epI?'✓':''}</i>`).join('')}<b title="+10%">★</b></div>
  <div class="epg">${card(t,1)}${card(nx,0)}</div>`;}
Object.assign(TRD,{"New: Ms. Gülgün's targets! Finish the chain for +10% production forever.":"Yeni: Gülgün Hanım'ın hedefleri! Zinciri bitir, kalıcı +%10 üretim kazan."});

$('pillC').addEventListener('click',e=>stCollectAll(e.currentTarget));
/* ---- one home screen: next step + order/target strip ---- */
function stGo(g){if(g==='pile'){stCollectAll($('pillC'));return;}if(g==='prod'){setSec('m');const t=document.querySelector('.tabs [data-tab="p"]');if(t)t.click();setTimeout(()=>{const b=document.querySelector('[data-prod="'+nextProd()+'"]');const it=b&&b.closest('.item');if(it){it.scrollIntoView({block:'center'});it.classList.remove('flash');void it.offsetWidth;it.classList.add('flash');}},80);return;}if(g==='ab'){setSec('o');const el=$('abroad');if(el){el.scrollIntoView({block:'center'});el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash');}return;}if(g==='sk'){skUse('r');return;}if(g[0]==='m'){const i=+g.slice(1);setSec('d');dSub='dep';renderList();const pm=mult;mult='max';const b=document.querySelector('#list .snup[data-buy="'+i+'"]');if(b)b.click();mult=pm;renderList();openDept(i);return;}if(g==='o'||g==='ep'){setSec('o');const el=$(g==='ep'?'epBox':'board');if(el){el.scrollIntoView({block:'start'});el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash');}return;}if(g[0]==='d'){openDept(+g.slice(1));return;}}
function htopUI(){const h=$('htop');if(!h)return;const vis=tab==='d'&&dSub==='dep';h.style.display=vis?'':'none';if(!vis)return;const o=S.order;let a='';
  if(o){const pr=Math.min(1,o.done/o.need),r=rate(),est=r>.001?(o.need-o.done)/r:Infinity,ok=o.t<0?false:est<=o.t;
    a=`<button class="hrow" data-go="o"><span class="hic">${ICN.box}</span><span class="htx"><b>${LANG==='tr'?(TRD[o.c]||o.c):o.c}</b><small>${o.kind==='hotel'&&o.stage==='test'?LL('Acceptance test','Kabul testi'):o.t<0?LL('Late!','Gecikti!'):LL('Finish ','Bitiş ')+(isFinite(est)?'~'+mmss(est):'—')+LL(' · Due ',' · Termin ')+mmss(o.t)+(ok?' ✓':' ⚠')}</small></span><span class="hbar"><i style="width:${(pr*100).toFixed(1)}%;background:${o.t<0||!ok?'var(--red)':'#2f9e5b'}"></i></span></button>`;}
  else if(S.offers.length)a=`<button class="hrow" data-go="o"><span class="hic">${ICN.box}</span><span class="htx"><b>${LL('New offers: ','Yeni teklif: ')+S.offers.length}</b><small>${LL('Pick one in Orders','Siparişler\'den birini seç')}</small></span><span class="harr">›</span></button>`;
  let g='';if(typeof epOn==='function'&&epOn()&&S.epL&&S.epL[S.epI]){const t=S.epL[S.epI],Q=EPT[t.k],[x,y]=epVal(t),tx=Q.abs?Q.tx(t):Q.tx(t);
    g=`<button class="hrow" data-go="ep"><span class="hic">${gSvg(22,34)}</span><span class="htx"><b>${tx}</b><small>${LL("Ms. Gülgün's target","Gülgün Hanım'ın hedefi")} · ${S.epI+1}/${EPN}</small></span><span class="hbar"><i style="width:${Math.min(100,x/y*100).toFixed(1)}%;background:#1f6f6a"></i></span></button>`;}
  let pr='';const k=nextProd();if(k>0&&S.money>=PRODUCTS[k].c){const pn=LANG==='tr'?(TRD[PRODUCTS[k].n]||PRODUCTS[k].n):PRODUCTS[k].n;pr=`<button class="hrow hot" data-go="prod"><span class="hic"><svg viewBox="-6 -94 104 96">${PRODUCTS[k].g()}</svg></span><span class="htx"><b>${LL('New product ready: ','Yeni ürün hazır: ')+pn}</b><small>${LL('Sale price ×','Satış fiyatı ×')+String(PRODUCTS[k].m).replace('.',',')} · ${fmtM(PRODUCTS[k].c)}</small></span><span class="harr">›</span></button>`;}
  const s=pr+a+g;if(h._s!==s){h._s=s;h.innerHTML=s;}}
let tapAcc=0,tapEl=null,tapT=0;
function stTap(e){if(S.lv[0]<1)return;S.taps++;sfx('tap',8);const p=tapPow(),ob=ordBusy();produce(p,true);const v=ob?p:p*price(),n=performance.now();if(!tapEl||!tapEl.isConnected||n-tapT>600){tapAcc=0;tapEl=document.createElement('div');tapEl.className='snfly sntf';document.body.appendChild(tapEl);const el=tapEl;setTimeout(()=>el.remove(),1100);const r=(e.target.closest('.sn')||document.body).getBoundingClientRect();tapEl.style.left=Math.max(4,r.left+r.width/2-50)+'px';tapEl.style.top=(r.top+70)+'px';}tapT=n;tapAcc+=v;tapEl.textContent='+'+(ob?fmt(tapAcc)+LL(' work',' iş'):fmtM(tapAcc));tapEl.style.animation='none';void tapEl.offsetWidth;tapEl.style.animation='';updateUI();}

$('htop').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b){sfx('pop');stGo(b.dataset.go);}});
$('list').addEventListener('pointerdown',e=>{const t=e.target.closest('[data-tapst]');if(t){e.preventDefault();stTap(e);}});
/* ---- auto backup: IndexedDB mirror, persistent storage, weekly Gülgün reminder, backup file ---- */
const bkCode=()=>{save();return btoa(unescape(encodeURIComponent(JSON.stringify(S))));};
function bkLoadCode(t){try{const o=JSON.parse(decodeURIComponent(escape(atob(String(t).replace(/\s+/g,'')))));if(!o||!Array.isArray(o.lv))return false;noSave=true;store.set('pompaFab',JSON.stringify(o));location.reload();return true;}catch(e){return false;}}
function idb(fn){try{const r=indexedDB.open('pumpz',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>{try{fn(r.result.transaction('kv',fn.ro?'readonly':'readwrite').objectStore('kv'));}catch(e){}};}catch(e){}}
var idbT=0;function idbSave(force){const n=Date.now();if(!force&&n-idbT<20000)return;idbT=n;const v=JSON.stringify(S);idb(st=>st.put(v,'save'));}
function idbRestore(){const g=st=>{const q=st.get('save');q.onsuccess=()=>{try{const L=JSON.parse(q.result||'null');if(!L||!Array.isArray(L.lv)||!(L.life>0))return;let cur=null;try{cur=JSON.parse(store.get('pompaFab')||'null');}catch(e){}
  if(cur&&cur.life>0)return;if(sessionStorage.getItem('pzRest'))return;sessionStorage.setItem('pzRest','1');noSave=true;store.set('pompaFab',JSON.stringify(L));location.reload();}catch(e){}};};g.ro=1;idb(g);}
idbRestore();
try{navigator.storage&&navigator.storage.persisted&&navigator.storage.persisted().then(p=>{if(!p&&navigator.storage.persist)navigator.storage.persist();});}catch(e){}
function bkName(){const d=new Date(),z=x=>String(x).padStart(2,'0');return 'pumpz-'+LL('backup','yedek')+'-'+d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())+'.txt';}
function bkShare(){const txt=bkCode(),nm=bkName();const done=()=>{S.bkLast=Date.now();save();toast(LL('Backup ready. Keep the file somewhere safe.','Yedek hazır. Dosyayı güvenli bir yere kaydet.'));};
  try{const f=new File([txt],nm,{type:'text/plain'});if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'Pumpz'}).then(done,()=>{});return;}}catch(e){}
  try{const u=URL.createObjectURL(new Blob([txt],{type:'text/plain'})),a=document.createElement('a');a.href=u;a.download=nm;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);done();}catch(e){xOpen('exp');}}
function bkTick(){if(!S.bkLast){S.bkLast=Date.now();return;}if(Date.now()-S.bkLast<7*864e5||(S.life||0)<1e5)return;if($('gm').classList.contains('on')||!slotFree())return;
  slotTake(120000);S.bkLast=Date.now()-6*864e5;const L=[["You did good work this week. Let's take a backup so none of it gets lost. I always keep a copy in my notebook.","Bu hafta güzel iş çıkardın. Bir yedek alalım, emek kaybolmasın. Ben her şeyin bir kopyasını defterimde tutarım."],["Erol trusts the computer. I trust a backup. Shall we take one?","Erol bilgisayara güvenir, ben yedeğe. Bir tane alalım mı?"]][Math.random()*2|0];
  gApprove(LL('Backup time','Yedek zamanı'),LL(L[0],L[1]),bkShare);$('gmY').textContent=LL('Take a backup','Yedeği al');$('gmN').textContent=LL('Later','Sonra');gmNo=()=>{S.bkLast=Date.now()-4*864e5;save();};}
(()=>{const r=$('expB').parentNode,b=document.createElement('button'),c=document.createElement('button'),fi=document.createElement('input');b.id='bkB';c.id='bkL';b.textContent=LL('Backup file','Yedek dosyası al');c.textContent=LL('Load from file','Dosyadan yükle');
  fi.type='file';fi.accept='.txt,text/plain';fi.style.display='none';r.prepend(c);r.prepend(b);r.appendChild(fi);b.addEventListener('click',bkShare);c.addEventListener('click',()=>fi.click());
  fi.addEventListener('change',()=>{const f=fi.files&&fi.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{if(!confirm(LL('Replace your current progress with this backup?','Şu anki ilerlemen bu yedekle değiştirilsin mi?')))return;if(!bkLoadCode(rd.result))alert(LL('That file is not a Pumpz backup.','Bu dosya bir Pumpz yedeği değil.'));};rd.readAsText(f);fi.value='';});})();
document.addEventListener('visibilitychange',()=>{if(document.hidden)idbSave(true);});
const OLc='#3b2a1e';
const ICN={
 d:`<svg viewBox="0 0 32 32"><path d="M3 28V14l6 4v-4l6 4v-4l6 4V6h5v22z" fill="#e0533a" stroke="${OLc}" stroke-width="2" stroke-linejoin="round"/><rect x="21" y="3" width="5" height="4" fill="#9aa3b5" stroke="${OLc}" stroke-width="2"/><rect x="6" y="20" width="4" height="4" fill="#ffd97a" stroke="${OLc}" stroke-width="1.5"/><rect x="13" y="20" width="4" height="4" fill="#ffd97a" stroke="${OLc}" stroke-width="1.5"/><path d="M2 28h28" stroke="${OLc}" stroke-width="2.4" stroke-linecap="round"/></svg>`,
 o:`<svg viewBox="0 0 32 32"><rect x="6" y="5" width="20" height="24" rx="3" fill="#fff8ec" stroke="${OLc}" stroke-width="2"/><rect x="11" y="2.5" width="10" height="6" rx="2" fill="#ffc23d" stroke="${OLc}" stroke-width="2"/><path d="M10 14l2 2 3-4M10 21l2 2 3-4" stroke="#2f9e5b" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 14h4M18 21h4" stroke="${OLc}" stroke-width="2" stroke-linecap="round"/></svg>`,
 e:`<svg viewBox="0 0 32 32"><circle cx="21" cy="11" r="5" fill="#f1c6a4" stroke="${OLc}" stroke-width="2"/><path d="M13 28c0-6 3.5-9 8-9s8 3 8 9z" fill="#2b6cb0" stroke="${OLc}" stroke-width="2" stroke-linejoin="round"/><circle cx="11" cy="12" r="5.5" fill="#e3a77d" stroke="${OLc}" stroke-width="2"/><path d="M5.5 11a5.5 5.5 0 0 1 11 0z" fill="#e0342b" stroke="${OLc}" stroke-width="2"/><path d="M2 29c0-6.5 4-10 9-10s9 3.5 9 10z" fill="#2f9e5b" stroke="${OLc}" stroke-width="2" stroke-linejoin="round"/></svg>`,
 i:`<svg viewBox="0 0 32 32"><rect x="3" y="4" width="26" height="24" rx="3" fill="#fff8ec" stroke="${OLc}" stroke-width="2"/><rect x="7" y="18" width="4" height="7" fill="#e0342b" stroke="${OLc}" stroke-width="1.5"/><rect x="14" y="13" width="4" height="12" fill="#ffc23d" stroke="${OLc}" stroke-width="1.5"/><rect x="21" y="8" width="4" height="17" fill="#2f9e5b" stroke="${OLc}" stroke-width="1.5"/><path d="M6 15l7-5 5 3 8-6" stroke="#2b6cb0" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
 m:`<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="12" fill="#fff8ec" stroke="${OLc}" stroke-width="2"/><circle cx="10" cy="16" r="2.4" fill="${OLc}"/><circle cx="16" cy="16" r="2.4" fill="${OLc}"/><circle cx="22" cy="16" r="2.4" fill="${OLc}"/></svg>`,
 box:`<svg viewBox="0 0 32 32"><path d="M4 10l12-6 12 6v13l-12 6-12-6z" fill="#d9a56a" stroke="${OLc}" stroke-width="2" stroke-linejoin="round"/><path d="M4 10l12 6 12-6M16 16v13" stroke="${OLc}" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M10 7l12 6v5" stroke="#fff8ec" stroke-width="2.5" fill="none"/><rect x="7" y="17" width="5" height="3" fill="#2f9e5b" transform="rotate(26 9.5 18.5)"/></svg>`};
function skinIcons(){document.querySelectorAll('.bnav button').forEach(b=>{const k=b.dataset.sec,el=b.querySelector('b');if(ICN[k]&&el)el.innerHTML=ICN[k];});
}
skinIcons();
function toastNow(t){const e=$('toast');e.textContent=t;e.classList.add('on');tqOn=true;clearTimeout(toastT);toastT=setTimeout(()=>{e.classList.remove('on');setTimeout(tqNext,450);},4200);}
$('rate').addEventListener('click',()=>{const inc=income()*divMul(),up=upkeep(),sl=salaries(),ob=S.order&&S.order.done<S.order.need;toastNow((ob?LL('During an order the line works for the order; sales pause. ','Sipariş sürerken hat siparişe çalışır, satış durur. '):'')+LL('Sales ','Satış ')+(ob?'0':'+'+fmtM(inc))+LL('/s · upkeep −','/sn · bakım −')+fmtM(up)+LL('/s · salaries −','/sn · maaş −')+fmtM(sl)+LL('/s','/sn'));});
let bSig='',detOpen=false;const oOpen={};
const kv=(l,v,c)=>`<div><small>${l}</small><b${c?` class="${c}"`:''}>${v}</b></div>`;
function comps(){return `<div class="steps"><span>⚙</span><span>Electric main pump: <b>our production</b></span><span>⛽</span><span>Diesel backup pump: <b>external supply</b></span><span>◎</span><span>Jockey pump: <b>from stock</b></span></div>`;}
function renderBoard(){const o=S.order,h=[];
  if(rcpt)h.push(`<div class="off rc"><h4><span>Delivered ✓</span><small>${rcpt.c}</small></h4><div class="kv">${kv('Collected',fmtM(rcpt.coll),'pos')}${kv('Materials',fmtM(-rcpt.mat))}${rcpt.pen?kv('Late penalty',fmtM(-rcpt.pen),'neg'):''}${kv('Net profit',fmtM(rcpt.coll-rcpt.mat),'pos')}</div><p class="note" style="text-align:left">Mr. Erol: "${rcpt.q}"</p></div>`);
  if(o){const paid=o.paid||0;
    if(o.kind==='hotel'){const X=isH(o)?null:TTX(o.tt);h.push(`<div class="off tnd"><h4><span><span>${ttOf(o).ic} </span><span>${o.c}</span><span class="tag r">Tender</span>${o.city!=null?'<span class="tag">📍 '+cityN(o.city)+'</span>':''}</span><small id="aT"></small></h4><span>1 set · ${fmt(o.need)} work</span>
      <div class="steps"><span id="sP"></span><span>${X?X.main:'Electric main + jockey'} <span id="aP"></span></span><span id="sD"></span><span>${X?X.ext:'Diesel backup'} <span id="aD"></span></span><span id="sX"></span><span>Acceptance test <span id="aX"></span></span></div>
      <div class="prog"><i id="aBar"></i></div><div class="kv">${kv('Paid materials',fmtM(paid))}${kv('To collect','<span id="aC"></span>','pos')}${kv('Capacity','100%')}</div>
      <button id="runTest">Run test</button><p class="note" style="text-align:left">${S.emp[1]?'Selin speeds up the test':'Hire Test Engineer Selin to halve the test time.'}</p></div>`);}
    else h.push(`<div class="off"><h4><span>${o.c}</span><small id="aT"></small></h4><span>${fmt(o.q)} × ${PRODUCTS[o.p].n} · ${fmt(o.uw)} work/unit</span><div class="prog"><i id="aBar"></i></div>
      <div class="kv">${kv('Assembled','<span id="aP"></span>')}${kv('Finish (no taps)','<span id="aE"></span>')}${kv('Taps saved','<span id="aS"></span>')}${kv('Paid materials',fmtM(paid))}${kv('To collect','<span id="aC"></span>','pos')}${kv('Work rate','<span id="aW"></span>')}</div>
      <p class="note" style="text-align:left">Standard pump sales pause while an order runs. Upgrades shorten the remaining time.</p></div>`);}
  const lawN=lawOn()?'<p class="note law">'+LL('Begüm back in <span class="lawc"></span> · this offer stays on the board','Begüm <span class="lawc"></span> sonra döner · Bu teklif panoda kalacak')+'</p>':'';
  S.offers.forEach(f=>{
    if(f.kind==='hotel'){const X=isH(f)?null:TTX(f.tt);const pl=(chOn('nodsl')?['B']:['A','B']).map(k=>{const t=tPlan(f,k);return `<div class="strat"><b>${X?(k==='A'?LL('Buy from stock, short deadline','Stoktan al, kısa termin'):LL('Wait for '+X.extW,cap(X.extW)+' beklenir')):k==='A'?'Ready set, short deadline':'Wait for diesel supply'}</b><p>${X?(k==='A'?LL('Buy stocked '+X.extW+'. Fast, lower profit.','Stoktaki '+X.extW+' alınır. Hızlı, kâr düşük.'):LL(cap(X.extW)+' arrive in '+secs(t.wait)+'. Slower, higher profit.',cap(X.extW)+' '+Math.round(t.wait)+' sn içinde gelir. Yavaş, kâr yüksek.')):k==='A'?'Buy a stocked diesel unit. Fast, lower profit.':'Diesel engine arrives in '+secs(t.wait)+'. Slower, higher profit.'}</p>
        <div class="kv">${kv('Net profit',fmtM(t.net),'pos')}${kv('Deadline',secs(t.d))}${kv('Finish (no taps)',secs(t.est),t.est<=t.d?'pos':'neg')}</div>
        <button data-tnd="${f.id}:${k}" ${o||S.money<t.cost?'disabled':''}>${o?'Finish your current order first':S.money<t.cost?'Need '+fmtM(t.cost)+' for materials':'Choose this plan'}</button></div>`}).join('');
      const cps=X?`<div class="steps">${X.comps.map(c=>`<span>${c[0]}</span><span>${c[1]}: <b>${c[2]}</b></span>`).join('')}</div>`:comps();
      const dts=X?X.det.map(x=>'<li>'+x+'</li>').join(''):'<li>Main pump: electric, 1,500 L/min at 8 bar</li><li>Backup pump: diesel, same duty, starts on power loss</li><li>Jockey pump: keeps the system at 8.5 bar</li><li>Delivery test: flow and pressure on the test bench</li>';
      const red=f.tt==='dc'?`<div class="orow"><button class="ghost${f.red?' on':''}" data-red="${f.id}">${f.red?'✓ ':''}${LL('Redundancy N+1','Yedeklilik N+1')}</button></div><p class="note" style="text-align:left">${LL('+1 standby pump: +25% work, +'+(rdH('t',3)?55:40)+'% revenue','+1 yedek pompa: +%25 iş, +%'+(rdH('t',3)?55:40)+' gelir')}</p>`:'';
      h.push(`<div class="off tnd"><h4><span><span>${ttOf(f).ic} </span><span>${f.c}</span><span class="tag r">Tender</span>${f.ref?'<span class="tag">Referral</span>':''}${f.op?'<span class="tag op">'+(f.bid?LL('🏆 Won','🏆 Kazanıldı'):LL('⚖ Open tender','⚖ Açık ihale'))+'</span>':''}${f.rum?'<span class="tag">'+LL('👂 Erol heard it','👂 Erol duymuştu')+'</span>':''}${f.city!=null?'<span class="tag">📍 '+cityN(f.city)+'</span>':''}</span></h4><span>1 set · ${fmt(tNeed(f))} work</span>${cps}
        <div class="kv">${kv('Revenue',fmtM(tRev(f)),'pos')}${kv('Materials','<span class="sm">A '+fmtM(tPlan(f,'A').cost)+' · B '+fmtM(tPlan(f,'B').cost)+'</span>')}</div><details id="tdet"${detOpen?' open':''}><summary>Technical details</summary><ul>${dts}</ul></details>${red}${lawN}${f.op&&!f.bid?bidHtml(f):pl}</div>`);return;}
    const can=S.prod[f.p];calcOffer(f);const est=f.need/Math.max(rate(),.001),minQ=Math.max(20,Math.ceil(f.q0*.25/10)*10);
    h.push(`<div class="off${can?'':' lock'}${f.free?' first':''}">${f.free?'<span class="tag fj">First job · materials free</span>':''}<h4><span>${f.c}${f.ref?'<span class="tag">Referral</span>':''}${f.dealer?'<span class="tag">Dealer</span>':''}</span><small>${secs(f.d)}</small></h4><span>${fmt(f.q)} × ${PRODUCTS[f.p].n} · ${fmt(f.uw)} work/unit</span>
      ${lawN}<div class="kv">${kv('Net profit',fmtM(f.rev-f.cost),'pos')}${kv('Deadline',secs(f.d))}${kv('Finish (no taps)',rate()>.001?'~'+secs(est):'Tap to build',est<=f.d?'pos':'neg')}</div>
      <details class="odet" data-id="${f.id}"${oOpen[f.id]?' open':''}><summary>Details</summary><div class="kv">${kv('Revenue',fmtM(f.rev))}${kv('Materials',f.free?'Paid by customer':fmtM(f.cost))}${kv('Status',est<=f.d?'On time':'Needs taps',est<=f.d?'pos':'neg')}</div>${f.dealer?'':'<p class="note" style="text-align:left">Quantity is fixed by the project specification.</p>'}</details>
      ${can?`<div class="orow">${f.dealer?`<button class="ghost" data-osm="${f.id}" ${f.q<=minQ?'disabled':''}>Smaller</button>`:''}<button class="ghost" data-oext="${f.id}" ${f.ext>=2?'disabled':''}>More time</button><button class="ghost" data-odec="${f.id}">Decline</button></div>
      <button data-oacc="${f.id}" ${o||S.money<f.cost?'disabled':''}>${o?'Finish your current order first':S.money<f.cost?'Need '+fmtM(f.cost)+' for materials':'Accept'}</button>`:`<p class="note" style="text-align:left">Requires: ${PRODUCTS[f.p].n}</p><div class="orow"><button class="ghost" data-odec="${f.id}">Decline</button></div>`}</div>`);});
  if(!o&&!S.offers.length)h.push('<p class="note">New offers are on the way.</p>');
  $('active').innerHTML='';$('offers').innerHTML=h.join('');$('refs').textContent=S.refs?'Reference cards: '+S.refs:'';updBoard();}
function boardSig(){const o=S.order;return JSON.stringify([rcpt&&rcpt.id,o&&o.kind,o&&o.stage,o&&(o.kind==='hotel'?(o.done>=o.need&&o.wait<=0):0),o&&o.t<0,lawOn(),S.offers.map(f=>[f.id,f.bid,f.op,(f.rv||[]).length,f.q,f.ext,f.red,S.money>=(f.kind==='hotel'?tPlan(f,'B').cost:f.cost),S.money>=(f.kind==='hotel'?tPlan(f,'A').cost:0),S.prod[f.p]]),S.refs,S.emp[1],LANG,Math.round(Math.log10(capRate())*4)]);}
function updBoard(){const sg=boardSig();if(sg!==bSig){bSig=sg;renderBoard();}document.querySelectorAll('.lawc').forEach(e=>e.textContent=mmss(S.lawT||0));if(sg!==bSig||!S.order)return;const o=S.order;if(!o)return;
  const T=$('aT');if(T)T.textContent=o.t>=0?secs(o.t):'Late '+secs(-o.t)+' · −'+Math.round(latePen(o)*100)+'%';const pr=Math.min(1,o.done/o.need),C=$('aC');if(C)C.textContent=fmtM(o.rev*(1-latePen(o)));
  if(o.kind==='hotel'){const ok=v=>v?'✓':'•';$('sP').textContent=ok(pr>=1);$('aP').textContent=Math.floor(pr*100)+'%';$('sD').textContent=ok(o.wait<=0);$('aD').textContent=o.strat==='A'?'In stock':o.wait>0?'Arrives in '+secs(o.wait):'Arrived';
    $('sX').textContent=ok(false);const rt=$('runTest');
    if(o.stage==='test'){const k=1-o.test/o.td;const tq=ttOf(o);$('aX').textContent=(tq.b*k).toFixed(1)+' bar · '+Math.round(tq.q*k).toLocaleString(LANG==='tr'?'tr-TR':'en-US')+' L/min';$('aBar').style.width=k*100+'%';rt.disabled=true;rt.textContent='Testing…';}
    else{$('aX').textContent=pr>=1&&o.wait<=0?'Ready':'Waiting';$('aBar').style.width=pr*100+'%';rt.disabled=!(pr>=1&&o.wait<=0);rt.textContent='Run test';}}
  else{$('aP').textContent=fmt(Math.min(o.q,Math.floor(o.done/o.uw)))+' / '+fmt(o.q);$('aBar').style.width=pr*100+'%';$('aE').textContent=estTxt(o.need-o.done);$('aS').textContent=rate()>.001&&o.tw?secs(o.tw/rate()):'—';$('aW').textContent=fmt(rate())+'/s';}}
document.getElementById('board').addEventListener('toggle',e=>{if(e.target.id==='tdet')detOpen=e.target.open;if(e.target.classList&&e.target.classList.contains('odet'))oOpen[e.target.dataset.id]=e.target.open;},true);
document.getElementById('board').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const id=+(b.dataset.oacc||b.dataset.osm||b.dataset.oext||b.dataset.odec||b.dataset.red||(b.dataset.tnd||b.dataset.bid||'').split(':')[0]||0);
  const f=S.offers.find(x=>x.id===id);
  if(b.id==='runTest'){const o=S.order;if(o&&o.kind==='hotel'&&o.done>=o.need&&o.wait<=0&&o.stage!=='test'){o.stage='test';o.td=testDur();o.test=o.td;sfx('pop');drawScene();}renderBoard();return;}
  if(!f)return;
  if(b.dataset.osm&&f.dealer){f.q=Math.max(20,Math.ceil(f.q0*.25/10)*10,Math.round(f.q*.75/10)*10);calcOffer(f);sfx('pop');}
  else if(b.dataset.red){f.red=!f.red;sfx('pop');}
  else if(b.dataset.oext){f.ext=Math.min(2,f.ext+1);calcOffer(f);sfx('pop');}
  else if(b.dataset.odec){S.offers=S.offers.filter(x=>x!==f);S.boardT=Math.min(S.boardT,8);sfx('tap');if(f.kind==='hotel')S.nextTender=240;}
  else if(b.dataset.oacc){calcOffer(f);if(S.order||S.money<f.cost)return;S.money-=f.cost;if(!f.free&&S.lots>0)S.lots--;S.order=Object.assign({},f,{done:0,t:f.d,paid:f.cost});S.offers=S.offers.filter(x=>x!==f);S.acc=(S.acc||0)+1;sfx('acc',15);drawScene();}
  else if(b.dataset.bid){bidOpen(f,b.dataset.bid.split(':')[1]);return;}
  else if(b.dataset.tnd){const k=b.dataset.tnd.split(':')[1],t=tPlan(f,k);if(S.order||S.money<t.cost)return;S.money-=t.cost;
    S.order={kind:'hotel',tt:f.tt,city:f.city,red:f.red,c:f.c,need:tNeed(f),done:0,rev:tRev(f),t:t.d,wait:t.wait,strat:k,stage:'prod',paid:t.cost};if(S.lots>0)S.lots--;zeynepDelay(S.order);S.offers=S.offers.filter(x=>x!==f);S.acc=(S.acc||0)+1;sfx('acc',15);drawScene();}
  bSig='';updBoard();updateUI();save();});
const GSTEPS=[['Open the Foundry',()=>S.lv[0]>0],['Accept your first order',()=>(S.acc||0)>=1],['Deliver it on time',()=>S.done>=1],['Buy an upgrade with the profit',()=>S.ug||S.done>=1&&S.emp.some(x=>x)]];
function guideUI(){const g=$('guide');if(S.guideDone){g.classList.remove('on');return;}const st=GSTEPS.map(x=>!!x[1]());const n=st.filter(Boolean).length;
  if(n===GSTEPS.length){S.guideDone=1;const r=Math.max(200,income()*30);gain(r);toast('Getting started complete! +'+fmtM(r));sfx('win');g.classList.remove('on');save();return;}
  const cur=st.indexOf(false),html=`<b>Getting started ${n}/${GSTEPS.length}</b><ol>${GSTEPS.map((x,i)=>`<li class="${st[i]?'ok':i===cur?'cur':''}">${x[0]}</li>`).join('')}</ol>`;
  if(g.dataset.h!==html){g.dataset.h=html;g.innerHTML=html;}g.classList.add('on');}

let fairT=0,gameOn=false;
function fairUI(){const f=$('fair');if(fairT>0&&!gameOn){f.classList.add('on');$('fTime').textContent=Math.ceil(fairT)+' s';}else f.classList.remove('on');}
$('fJoin').addEventListener('click',startGame);
function startGame(){fairT=0;gameOn=true;S.fairs++;let left=15,deals=0;const grid=$('grid');grid.innerHTML=Array.from({length:9},(_,i)=>`<button class="booth" data-b="${i}" aria-label="Booth"></button>`).join('');
  $('game').classList.add('on');$('gInfo').textContent='Deals: 0';$('gTime').textContent=15;fairUI();
  const live=new Map();
  const spawn=()=>{const free=[...Array(9).keys()].filter(i=>!live.has(i));if(!free.length)return;const i=free[Math.random()*free.length|0],spy=Math.random()<.22;
    const e=EMPS[Math.random()*EMPS.length|0].f,f=spy?{s:'#d9a37a',h:'#111',t:'short',m:1}:{s:e.s,h:e.h,t:e.t};
    const el=grid.children[i];el.className='booth'+(spy?' spy':'');el.innerHTML=face(f,60).replace('</svg>',spy?'<rect x="-11" y="-7" width="9" height="5" rx="2" fill="#111"/><rect x="2" y="-7" width="9" height="5" rx="2" fill="#111"/><path d="M-2 -5h4" stroke="#111" stroke-width="1.5"/></svg>':'</svg>');
    live.set(i,{spy,t:setTimeout(()=>{live.delete(i);el.innerHTML='';el.className='booth';},spy?1100:850+Math.random()*300)});sfx('pop');};
  grid.onclick=ev=>{const b=ev.target.closest('.booth');if(!b)return;const i=+b.dataset.b,c=live.get(i);if(!c)return;clearTimeout(c.t);live.delete(i);
    if(c.spy){deals=Math.max(0,deals-2);b.className='booth bad';sfx('bad',40);}else{deals++;b.className='booth hit';sfx('tap',10);}
    b.innerHTML='';setTimeout(()=>{if(!live.has(i))b.className='booth';},200);$('gInfo').textContent='Deals: '+deals;};
  const sp=setInterval(spawn,480);spawn();
  const tm=setInterval(()=>{left--;$('gTime').textContent=left;if(left<=0){clearInterval(sp);clearInterval(tm);live.forEach(c=>clearTimeout(c.t));
    S.bestFair=Math.max(S.bestFair||0,deals);S.fdeals=(S.fdeals||0)+deals;const g=deals*Math.max(150,income()*10)*(1+.1*S.inv);gain(g);
    sfx(deals?'win':'fail',deals?[30,50,30]:0);S.nextFair=180+Math.random()*90;
    const fin=w=>{$('game').classList.remove('on');$('negBox').hidden=true;$('grid').style.display='';$('gNote').style.display='';gameOn=false;bSig='';renderBoard&&renderBoard();updateUI();
      const pt='You earned '+fmtM(g)+'. Mr. Erol: "'+(deals>=20?'Legendary! I handed out all my business cards. Twice.':deals>=10?'Great job! I mostly stood near the free coffee.':'Not bad. Next year we bring a bigger banner.')+'"';modal(deals+' deals at the fair!',pt,'Collect',w?'<span>'+pt+'</span><br><br><b>🤝 '+LL(w+' fair deal'+(w>1?'s are':' is')+' waiting in Orders.',w+' fuar anlaşması Siparişler\'de seni bekliyor.')+'</b>':null);save();};
    const nn=deals>=12?3:deals>=6?2:deals>=1?1:0;
    if(nn){$('grid').style.display='none';$('grid').innerHTML='';$('gNote').style.display='none';$('negBox').hidden=false;$('gTime').textContent='🤝';$('gInfo').textContent=LL('Customers want to talk','Müşteriler görüşmek istiyor');negStart(nn,fin);}else fin(0);}},1000);}
$('negBox').addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(b&&neg&&!b.disabled)negAct(b.dataset.n);});
/* ---- trade fair negotiation table (FIFA transfer style) ---- */
const NEG=[
 {k:'muni',n:['Municipal Water Works','Belediye Su İşleri'],f:{s:'#e0b089',h:'#555',t:'short',g:1},pm0:.95,up:.06,pat:2,ext:true,T:[140,200],
  hi:["Budget is tight this year. We can pay this, no more.","Bütçe bu yıl dar. Bunu öderiz, fazlası yok."],
  yes:["Fine. Let's sign before the council changes its mind.","Tamam. Meclis fikrini değiştirmeden imzalayalım."],
  co:["Every lira goes through three committees. I can go to %p, that's it.","Her kuruş üç komisyondan geçiyor. En fazla %p yaparım."],
  no:["That's not a price, that's a dream.","Bu fiyat değil, hayal."],bye:["We'll put it out to tender instead. Good day.","O zaman ihaleye çıkarız. İyi günler."],
  xy:["More time? Perfect, our pipes aren't going anywhere.","Daha fazla süre mi? Olur, borularımız bir yere kaçmıyor."],xn:["",""]},
 {k:'hotel',n:['Hotel chain purchasing','Otel zinciri satın alma'],f:{s:'#f1c6a4',h:'#7a3b1e',t:'long',g:1},pm0:1.12,up:.25,pat:2,ext:false,T:[70,110],
  hi:["Season opens soon. We need pumps fast, and we pay well for fast.","Sezon açılıyor. Pompaları hızlı istiyoruz, hıza da iyi para veririz."],
  yes:["Done! I'll tell the GM we got the best supplier in town.","Anlaştık! Genel müdüre şehrin en iyi tedarikçisini bulduğumu söyleyeceğim."],
  co:["You're good. I can stretch to %p if you keep the date.","İyisiniz. Tarihi tutarsanız %p'e kadar çıkarım."],
  no:["Ha! Even our presidential suite isn't that pricey.","Ha! Kral dairemiz bile bu kadar pahalı değil."],bye:["Sorry, the season won't wait. Another supplier then.","Kusura bakmayın, sezon beklemez. Başka tedarikçiye gidiyoruz."],
  xy:["",""],xn:["More time? The guests arrive in spring, not autumn!","Daha fazla süre mi? Misafirler sonbaharda değil, baharda geliyor!"]},
 {k:'dealer',n:['Our old dealer, Master Hüseyin','Eski bayimiz Hüseyin Usta'],f:{s:'#c98d63',h:'#ddd',t:'short',m:1},pm0:1,up:.12,pat:4,ext:true,T:[120,180],
  hi:["Son, we've worked together for years. Fair price, as always?","Evladım, yıllardır beraber çalışıyoruz. Her zamanki gibi hakkaniyetli fiyat?"],
  yes:["Hayırlı olsun! Say hello to Mr. Erol for me.","Hayırlı olsun! Erol Bey'e selamımı söyle."],
  co:["For you, %p. But don't tell the other dealers.","Sana %p olsun. Ama diğer bayilere söyleme."],
  no:["Son, at these prices my customers will buy from abroad.","Evladım, bu fiyata müşterim yurt dışından alır."],bye:["Let's talk at the next fair, son. Take care.","Bir sonraki fuarda konuşuruz evladım. Kendine iyi bak."],
  xy:["Of course, take your time. Quality first.","Tabii, acele etme. Önce kalite."],xn:["",""]},
 {k:'build',n:['Contractor firm','Müteahhit firma'],f:{s:'#d9a37a',h:'#2a1a10',t:'short'},pm0:1.02,up:.14,pat:3,ext:true,T:[110,170],
  hi:["Twelve blocks, two basements. Pumps for all of them. Interested?","On iki blok, iki bodrum. Hepsinin pompası. İlgilenir misiniz?"],
  yes:["Deal. I'll send the site manager's number.","Anlaştık. Şantiye şefinin numarasını gönderiyorum."],
  co:["Concrete prices went up too. %p is my limit.","Beton fiyatları da arttı. Benim sınırım %p."],
  no:["At that price I'd rather dig a well myself.","O fiyata kuyuyu kendim kazarım daha iyi."],bye:["We're done here. The cranes won't wait.","Burada bitti. Vinçler beklemez."],
  xy:["Fine, the foundation isn't poured yet anyway.","Olur, zaten temel daha atılmadı."],xn:["",""]},
 {k:'osb',n:['Industrial zone plant manager','OSB fabrika müdürü'],f:{s:'#e3a77d',h:'#3b2a20',t:'cap'},pm0:1.05,up:.10,pat:3,ext:true,T:[100,160],
  hi:["Our cooling line needs reliable pumps. Downtime costs us more than pumps.","Soğutma hattımıza güvenilir pompa lazım. Duruş, pompadan pahalıya patlıyor."],
  yes:["Good. Send the datasheets, our engineers will love them.","Güzel. Teknik föyleri gönderin, mühendislerimiz bayılacak."],
  co:["I can justify %p to finance. Not a kuruş more.","Finansa %p'i açıklayabilirim. Bir kuruş fazlası olmaz."],
  no:["Our accountant would faint. Let's be realistic.","Muhasebecimiz bayılır. Gerçekçi olalım."],bye:["I'll check other suppliers. Thanks for your time.","Diğer tedarikçilere bakacağım. Vaktiniz için teşekkürler."],
  xy:["Okay, as long as it arrives before the summer shutdown.","Tamam, yaz bakım duruşundan önce gelsin yeter."],xn:["",""]}];
let neg=null;
const negPct=m=>{const v=Math.round((m-1)*100),a=Math.abs(v);return v===0?LL('list price','liste fiyatı'):v<0?LL(a+'% discount','%'+a+' indirim'):LL('+'+a+'%','+%'+a);};
function negStart(n,done){if(n<=0||!S.prod.some(Boolean)){done();return;}const ps=NEG.slice().sort(()=>Math.random()-.5).slice(0,n);neg={L:ps,i:-1,done,won:0};negNext();}
function negNext(){neg.i++;const P=neg.L[neg.i];if(!P){const w=neg.won,d=neg.done;neg=null;d(w);return;}
  const f=mkOffer({T:P.T[0]+Math.random()*(P.T[1]-P.T[0])});f.pm=P.pm0;calcOffer(f);neg.f=f;neg.P=P;neg.pat=P.pat;neg.cap=P.pm0+P.up*(.75+Math.random()*.5);neg.ext=false;neg.tip=null;neg.line=LL(P.hi[0],P.hi[1]);neg.mood='';negUI();}
function negUI(){const P=neg.P,f=neg.f,b=$('negBox');const pt=Array.from({length:P.pat},(_,i)=>`<i class="${i<neg.pat?'on':''}"></i>`).join('');
  const pn=LANG==='tr'?(TRD[PRODUCTS[f.p].n]||PRODUCTS[f.p].n):PRODUCTS[f.p].n;
  b.innerHTML=`<div class="nhd"><span>${LL('Negotiation','Pazarlık masası')} ${neg.i+1}/${neg.L.length}</span><span class="npat" title="${LL('Patience','Sabır')}">${LL('Patience','Sabır')} ${pt}</span></div>
  <div class="nwho"><div class="nface ${neg.mood}">${face(P.f,64)}</div><div><b>${LL(P.n[0],P.n[1])}</b><p class="nsay">“${neg.line}”</p></div></div>
  <div class="nreq"><div><small>${LL('Order','Sipariş')}</small><b>${fmt(f.q)} × ${pn}</b></div><div><small>${LL('Price','Fiyat')}</small><b>${fmtM(f.rev)}</b><em class="${f.pm<.995?'neg':''}">${negPct(f.pm)}</em></div><div><small>${LL('Delivery','Teslim')}</small><b>${mmss(f.d)}</b></div></div>${negTipHtml()}
  <div class="nbtn"><button data-n="ok">${LL('Accept','Kabul et')}</button><button class="ghost" data-n="up">${LL('Ask +10% price','Fiyatı %10 artır')}</button><button class="ghost" data-n="time" ${neg.ext?'disabled':''}>${LL('Ask for more time','Daha uzun süre iste')}</button><button class="ghost" data-n="no">${LL('Decline','Reddet')}</button>${neg.tip?'':`<button class="ghost nwh" data-n="tip">🤫 ${LL('Ask for a whisper','Fısıltı iste')}</button>`}</div>`;}
function negAct(a){const P=neg.P,f=neg.f;const say=(x,m)=>{neg.line=x.replace('%p',negPct(f.pm));neg.mood=m||'';};
  if(a==='tip'){if(!neg.tip){neg.tip=negTip();sfx('pop');negUI();}return;}
  if(neg.tip){if(a==='up')neg.tip.p='';else if(a==='time')neg.tip.x='';else neg.tip.p=neg.tip.x='';}
  if(a==='ok'){f.c=LL(P.n[0],P.n[1])+' 🤝';f.fair=1;S.offers.unshift(f);neg.won++;sfx('win',[20,40]);say(LL(P.yes[0],P.yes[1]),'happy');negUI();$('negBox').querySelector('.nbtn').innerHTML=`<button data-n="next">${LL('Shake hands','El sıkış')}</button>`;return;}
  if(a==='next'||a==='no'){if(a==='no')sfx('tap');negNext();return;}
  if(a==='up'){const t=f.pm+.10;if(t<=neg.cap){f.pm=t;calcOffer(f);S.negUp=(S.negUp||0)+1;sfx('buy');say(LL(['All right, '+negPct(t)+' it is.','Hmm… fine, '+negPct(t)+'.','You drive a hard bargain. '+negPct(t)+'.'][Math.random()*3|0],['Peki, '+negPct(t)+' olsun.','Hmm… tamam, '+negPct(t)+'.','Sıkı pazarlıkçısınız. '+negPct(t)+' olsun.'][Math.random()*3|0]),'happy');}
    else{neg.pat--;if(neg.pat<=0){sfx('fail');say(LL(P.bye[0],P.bye[1]),'mad');negUI();$('negBox').querySelector('.nbtn').innerHTML=`<button data-n="next">${LL('Next customer','Sıradaki müşteri')}</button>`;return;}
      const c=Math.max(f.pm,Math.min(neg.cap,(f.pm+neg.cap)/2+.01));if(c>f.pm+.004){f.pm=Math.round(c*100)/100;calcOffer(f);say(LL(P.co[0],P.co[1]),'');}else say(LL(P.no[0],P.no[1]),'mad');sfx('bad',20);}
    negUI();return;}
  if(a==='time'){neg.ext=true;if(P.ext){f.d0=Math.round(f.d0*1.3);calcOffer(f);sfx('buy');say(LL(P.xy[0],P.xy[1]),'happy');}else{neg.pat--;sfx('bad',20);if(neg.pat<=0){say(LL(P.bye[0],P.bye[1]),'mad');negUI();$('negBox').querySelector('.nbtn').innerHTML=`<button data-n="next">${LL('Next customer','Sıradaki müşteri')}</button>`;return;}say(LL(P.xn[0],P.xn[1]),'mad');}negUI();}}
/* ---- New Year event 2026/27: snow, decorations, gift boxes, New Year orders, midnight scene ---- */
const nyOn=()=>{const e=evNow();return !!(e&&e.k==='ny');};
function nyTree(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-8" width="6" height="8" fill="#6b4a2b"/><path d="M0 -52 L16 -26 H8 L20 -8 H-20 L-8 -26 H-16Z" fill="#2f7a4a" stroke="#1c3b2b" stroke-width="1.5" stroke-linejoin="round"/><path d="M-12 -20 q12 6 24 -2 M-8 -33 q8 5 16 -1" stroke="#ffc23d" stroke-width="1.6" fill="none"/>${[[-9,-16,'#e0342b'],[8,-14,'#2b6cb0'],[-4,-30,'#ffc23d'],[5,-38,'#e0342b'],[12,-22,'#fff']].map(([a,b,c],k)=>`<circle class="blink" style="animation-duration:${1.2+k*.3}s" cx="${a}" cy="${b}" r="2" fill="${c}"/>`).join('')}<path d="M0 -58 l2 4 h4 l-3 3 l1 4 l-4 -2 l-4 2 l1 -4 l-3 -3 h4z" fill="#ffc23d"/><rect x="-22" y="-7" width="10" height="7" rx="1" fill="#e0342b" stroke="#1c1c1c" stroke-width="1"/><rect x="13" y="-6" width="9" height="6" rx="1" fill="#2b6cb0" stroke="#1c1c1c" stroke-width="1"/><path d="M-17 -7 v7 M17.5 -6 v6" stroke="#ffc23d" stroke-width="1.5"/></g>`;}
function nySnow(W,top){return `<path d="M-300 170 Q-200 164 -100 169 T100 168 T300 170 T500 167 T700 170 T900 168 T1100 170 T1400 168 V178 H-300z" fill="#f4f8ff" opacity=".95"/><rect x="13" y="${top-4}" width="${W+6}" height="6" rx="3" fill="#fbfdff" stroke="#c9d6e6" stroke-width=".8"/>${nyTree(196,171,1)}${nyTree(600,170,.8)}`;}
const NYST=`<g class="nyst"><path d="M0 9 Q48 22 97 9 T195 9 T292 9 T390 9" stroke="#2b3a2b" stroke-width="1.4" fill="none"/>${Array.from({length:13},(_,k)=>`<circle class="blink" style="animation-duration:${1+k%4*.35}s" cx="${15+k*30}" cy="${13+(k%2)*3}" r="3.2" fill="${['#e0342b','#ffc23d','#2f9e5b','#2b6cb0'][k%4]}"/>`).join('')}</g><path d="M0 190 V183 q30 -6 60 0 t65 0 t65 0 t65 0 t65 0 t70 0 V190z" fill="#f4f8ff"/>`;
const NYC=[['Mall New Year light-show fountain','AVM yılbaşı ışık şovu fıskiyesi'],['Ski resort snowmaking pumps','Kayak merkezi kar makinesi pompaları'],['Hotel New Year gala','Otel yılbaşı galası'],['Ice rink cooling loop','Buz pateni pisti soğutması'],['Town square festive fountain','Meydanın yılbaşı fıskiyesi']];
let nyOT=40,nyGT=25,nyGEl=null;
function nyOrder(){if(!S.prod.some(Boolean))return;const n=NYC[Math.random()*NYC.length|0],f=mkOffer({T:140+Math.random()*120});f.pm=1.5;calcOffer(f);f.c='🎄 '+LL(n[0],n[1])+' · +'+(LANG==='tr'?'%50':'50%');f.ny=1;S.offers.unshift(f);
  toast('🎄 '+LL('New Year order: '+n[0]+' pays 50% more! See Orders.','Yılbaşı siparişi: '+n[1]+' %50 fazla ödüyor! Siparişler\'e bak.'));if(typeof renderList==='function'&&tab==='o')renderList();}
const GIFT='<svg viewBox="-24 -30 48 54" width="54" height="60"><rect x="-18" y="-8" width="36" height="28" rx="3" fill="#e0342b" stroke="#2a1a10" stroke-width="2.5"/><rect x="-21" y="-16" width="42" height="10" rx="3" fill="#ff5a4a" stroke="#2a1a10" stroke-width="2.5"/><rect x="-4" y="-16" width="8" height="36" fill="#ffc23d" stroke="#2a1a10" stroke-width="2"/><path d="M0 -16 q-14 -14 -16 -4 q2 6 16 4 q14 2 16 -4 q-2 -10 -16 4" fill="#ffc23d" stroke="#2a1a10" stroke-width="2"/></svg>';
function nyGift(){const d=new Date(),k=d.getDate()+'.'+d.getMonth();if(!S.nyG||S.nyG.d!==k)S.nyG={d:k,n:0};if(S.nyG.n>=12)return;
  const b=document.createElement('button');b.className='nyGift';b.setAttribute('aria-label',LL('Gift box','Hediye kutusu'));b.innerHTML=GIFT;b.style.left=(12+Math.random()*62)+'%';b.style.top=(22+Math.random()*40)+'%';document.body.appendChild(b);nyGEl=b;sfx('pop');
  const kill=()=>{if(b.isConnected){b.classList.add('out');setTimeout(()=>b.remove(),400);}if(nyGEl===b)nyGEl=null;};setTimeout(kill,14000);
  b.addEventListener('click',()=>{if(b.classList.contains('out'))return;S.nyG.n++;const r=Math.random();
    if(r<.65){const g=Math.max(500,income()*45);gain(g);toastNow('🎁 '+LL('Gift box: +','Hediye kutusu: +')+fmtM(g));}
    else if(r<.9){boost(2,30);toastNow('🎁 '+LL('Gift box: production ×2 for 30 seconds!','Hediye kutusu: 30 saniye üretim ×2!'));}
    else{const g=Math.max(1500,income()*120);gain(g);toastNow('🎁✨ '+LL('Golden gift box! +','Altın hediye kutusu! +')+fmtM(g));}
    sfx('win',[20,30]);kill();save();});}
const NYL=()=>[[N,"Ms. Gülgün, it's almost midnight! I brought fireworks.","Gülgün Hanım, gece yarısı geldi sayılır! Havai fişek getirdim."],[GU,"Erol, this is a pump factory. Not near the diesel tanks.","Erol, burası pompa fabrikası. Dizel tanklarının yanında olmaz."],[N,"Fine... Then I'll test the fire pumps instead. Water show!","Peki... O zaman yangın pompalarını test edeyim. Su şovu!"],[GU,"That one I allow. NFPA would be proud.","Ona izin var. NFPA gurur duyardı."],[N,"Ten, nine, eight... Who stopped the clock on the wall?","On, dokuz, sekiz... Duvardaki saati kim durdurdu?"],[GU,"You did, last year. With the ladder. Anyway... Happy New Year, everyone!","Sen durdurdun, geçen yıl. Merdivenle. Neyse... Mutlu yıllar herkese!"],[N,"Happy New Year! May all our pumps run and all our tenders win.","Mutlu yıllar! Bütün pompalarımız çalışsın, bütün ihalelerimiz kazansın."],[GU,"And may Erol finally find the key. New Year gift: a big bonus for the whole team.","Erol da sonunda anahtarı bulsun. Yılbaşı hediyesi: bütün ekibe büyük ikramiye."]];
function nySceneDue(){const d=new Date(),m=d.getMonth(),dd=d.getDate();return (m===11&&dd===31&&d.getHours()>=18)||(m===0&&dd<=7);}
function nyTick(dt){if(!nyOn())return;
  if(has('staff')&&nySceneDue()){const id='nys'+(new Date().getMonth()===0?new Date().getFullYear()-1:new Date().getFullYear());if(S.nyS!==id&&freeScene()&&!epSc&&!ordBusy()){S.nyS=id;const g=Math.max(5000,income()*900);gain(g);epSc={e:0,L:NYL().concat([[GU,'New Year bonus: +'+fmtM(g)+'. Happy New Year from Pumpz!','Yılbaşı ikramiyesi: +'+fmtM(g)+'. Pumpz ailesinden mutlu yıllar!']]),j:0,ch:LL('New Year','Yılbaşı')+' 🎆',t:LL('Midnight at the factory','Fabrikada gece yarısı'),btn:LL('Happy New Year!','Mutlu yıllar!')};epLine();$('story').classList.add('on');if(nyGEl){nyGEl.remove();nyGEl=null;}sfx('fanfare');save();return;}}
  if(S.lv[0]>0){nyOT-=dt;if(nyOT<=0){nyOT=240+Math.random()*120;if(!S.offers.some(o=>o.ny)&&!gameOn)nyOrder();}}
  nyGT-=dt;if(nyGT<=0){nyGT=70+Math.random()*60;if(!nyGEl&&!gameOn&&freeScene()&&!epSc&&sec==='d'&&!document.hidden&&S.lv[0]>0)nyGift();}}
/* ---- Ending: Erol hands the factory over (after the megaproject finale) ---- */
const bossN=()=>S.boss?S.boss.n+' '+(S.boss.g==='h'?LL('(Ms.)','Hanım'):LL('(Mr.)','Bey')):'';
const BNAME=()=>S.boss?(LANG==='tr'?S.boss.n+(S.boss.g==='h'?' Hanım':' Bey'):(S.boss.g==='h'?'Ms. ':'Mr. ')+S.boss.n):'';
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let hoOn=false;
function hoAsk(cb){const d=document.createElement('div');d.className='modal on hoAsk';let g=(S.boss&&S.boss.g)||'b';
  d.innerHTML=`<div class="box"><div class="ch">${LL('That night','O gece')}</div><h2>${LL('Mr. Erol wants to see you','Erol Bey seni odasına çağırıyor')}</h2><p>${LL('Before you go in: what is your name?','İçeri girmeden önce: adın ne?')}</p><input id="hoIn" maxlength="16" autocomplete="off" placeholder="${LL('Your name','Adın')}" value="${S.boss?esc(S.boss.n):''}"><div class="chips sup" style="justify-content:center;margin:10px 0"><button class="chip${g==='b'?' on':''}" data-g="b">${LL('Mr.','Bey')}</button><button class="chip${g==='h'?' on':''}" data-g="h">${LL('Ms.','Hanım')}</button></div><button id="hoGo">${LL('Knock on the door','Kapıyı çal')}</button></div>`;
  document.body.appendChild(d);const inp=d.querySelector('#hoIn');setTimeout(()=>inp.focus(),300);
  d.addEventListener('click',e=>{const c=e.target.closest('[data-g]');if(c){g=c.dataset.g;d.querySelectorAll('[data-g]').forEach(x=>x.classList.toggle('on',x===c));sfx('tap');return;}
    if(e.target.id==='hoGo'){const n=(inp.value||'').trim().replace(/\s+/g,' ').slice(0,16)||LL('Boss','Patron');sfx('pop');d.remove();cb(n,g);}});
  inp.addEventListener('keydown',e=>{if(e.key==='Enter')d.querySelector('#hoGo').click();});}
function hoLines(X,T){return [[N,`Everyone has gone home after the opening. Come, ${X}, sit down. I made two teas.`,`Açılıştan sonra herkes evine gitti. Gel ${X}, otur biraz. İki çay koydum.`],
 [N,"Remember the first day? One machine, one key. And I lost the key.","İlk günü hatırlıyor musun? Tek makine, tek anahtar. Anahtarı da ben kaybetmiştim."],
 [GU,"Erol has rehearsed this for months. In front of the mirror. I heard every word.","Erol aylardır bunu prova ediyor. Aynanın karşısında. Her kelimesini duydum."],
 [N,`Gülgün! ...Anyway. ${X}, we built this factory, but you made it grow.`,`Gülgün! ...Neyse. ${X}, bu fabrikayı biz kurduk ama sen büyüttün.`],
 [N,"I'm retiring. From today, the new boss of Pumpz is you.","Ben artık emekli oluyorum. Bugünden itibaren Pumpz A.Ş.'nin yeni patronu sensin."],
 [GU,"I'm staying on the board. I'll still set the targets, sorry.","Ben yönetim kurulunda kalıyorum. Hedefleri yine ben veririm, kusura bakma."],
 [N,"And I'll be your advisor. Free of charge. Paid in tea only.","Ben de danışmanın olacağım. Ücretsiz. Sadece çay karşılığında."],
 [GU,`We are proud of you, ${T}. Good luck.`,`Seninle gurur duyuyoruz ${T}. Hayırlı olsun.`],
 [N,"Here, the factory key. Don't lose it... Actually it's the spare. The real one is still lost.","Al bakalım, fabrikanın anahtarı. Sakın kaybetme... Aslında bu yedeği. Asıl anahtar hâlâ kayıp."]];}
function hoPost(){return [[N,"Good morning, boss! I'm retired, but the tea ran out, so I brought some.","Günaydın patron! Emekli oldum ama çay bitmiş, onu getirdim."],
 [GU,"Erol, you came yesterday too. And the day before.","Erol, dün de geldin. Evvelsi gün de."],
 [N,"Advisory services! ...Also, I found the key. It was under the flowerpot.","Danışmanlık hizmeti! ...Bir de anahtarı buldum. Saksının altındaymış."],
 [GU,"You put that flowerpot there thirty years ago.","O saksıyı oraya otuz yıl önce sen koymuştun."],
 [N,"I told you. A very safe place.","Dedim ya. Çok güvenli bir yer."]];}
function hoCredits(X,done){const nm=k=>LANG==='tr'?(TRD[EMPS[k].n]||EMPS[k].n):EMPS[k].n;
  const rows=[['PUMPZ A.Ş.','t'],[LL('New Boss','Yeni Patron'),'h'],[X,''],[LL('Founder, Advisor & Tea Supplier','Kurucu, Danışman ve Çay Sorumlusu'),'h'],[LL('Mr. Erol','Erol Bey'),''],[LL('Chair of the Board','Yönetim Kurulu Başkanı'),'h'],[GN(),''],[LL('The team','Ekip'),'h']].concat(EMPS.map((_,k)=>[nm(k),'']),[[LL('Every pump that ever ran','Bugüne kadar çalışan bütün pompalar'),'h'],[LL('…and the lost key','…ve kayıp anahtar'),''],[LL('Thank you for playing.','Oynadığın için teşekkürler.'),'t']]);
  const d=document.createElement('div');d.className='crd';d.innerHTML=`<div class="crl">${rows.map(([a,c])=>`<div class="${c}">${esc(a)}</div>`).join('')}</div><button class="ghost crs">${LL('Skip','Geç')}</button>`;document.body.appendChild(d);sfx('fanfare');
  let fin=false;const end=()=>{if(fin)return;fin=true;d.classList.add('out');setTimeout(()=>{d.remove();done();},500);};
  d.querySelector('.crl').addEventListener('animationend',end);d.querySelector('.crs').addEventListener('click',end);}
function hoPlay(replay){if(hoOn)return;hoOn=true;
  const run=(n,g)=>{S.boss={n,g,at:S.boss&&S.boss.at||Date.now()};save();const X=esc(n),T=esc(BNAME());
    epSc={e:0,L:hoLines(X,T),j:0,ch:LL('Epilogue','Son'),t:LL('The key','Anahtar'),btn:LL('Thank you, Mr. Erol','Teşekkürler Erol Bey'),then:()=>hoCredits(X,()=>{
      epSc={e:0,L:hoPost(),j:0,ch:LL('After the credits','Jenerikten sonra'),t:LL('Monday morning','Pazartesi sabahı'),btn:LL('Good morning!','Günaydın!'),then:()=>{hoOn=false;if(!replay){S.hoDone=1;if(!S.newSub)S.newSub={};S.newSub['d:hq']=1;albMs&&albMs('boss');toast('🌍 '+LL('New: Holding! Factory › Holding — appoint branch managers.','Yeni: Holding! Fabrika › Holding — şube müdürlerini ata.'));toast('👑 '+LL('You are now the boss of Pumpz, '+BNAME()+'!','Artık Pumpz\'ın patronusun, '+BNAME()+'!'));}megaSig='';megaUI();renderList();save();}};
      epLine();$('story').classList.add('on');sfx('pop');})};
    epLine();$('story').classList.add('on');sfx('win',[30,50,30]);};
  if(replay&&S.boss)run(S.boss.n,S.boss.g);else hoAsk(run);}
function hoTick(){if(hoOn||S.hoDone||(S.mega||0)<5)return;if(!freeScene()||epSc||ordBusy()||$('story').classList.contains('on')||$('bubble').classList.contains('on'))return;hoPlay(false);}
const EROL_ADV=[["Advisor's note: more tea, more pumps.","Danışman notu: çay artarsa pompa artar."],["I'm only here for the tea. And to check the foundry. And the tea.","Sadece çay için geldim. Bir de dökümhaneye bakmaya. Bir de çay için."],["Retirement is great. I come to work every day.","Emeklilik harika. Her gün işe geliyorum."],["Boss, may I suggest something? It was my idea, of course.","Patron, bir önerim var. Benim fikrimdi tabii."]];
/* ---- Boss mode: Holding (branches with managers, branch orders, holding goals) ---- */
const MGR=[{n:['Master Nuri','Nuri Usta'],f:{s:'#d9a37a',h:'#bbb',t:'cap',m:1},tr:'gel',q:['I know every bolt in this town.','Bu şehirdeki her cıvatayı tanırım.']},
 {n:['Ms. Leyla','Leyla Hanım'],f:{s:'#c98d63',h:'#2a1a10',t:'long'},tr:'sip',q:['In the desert, water is gold. And so are pumps.','Çölde su altındır. Pompa da öyle.']},
 {n:['Mr. Ayaz','Ayaz Bey'],f:{s:'#f1d2b8',h:'#e6e2d8',t:'short',g:1},tr:'hiz',q:['Cold hands, warm motors.','Eller soğuk, motorlar sıcak.']},
 {n:['Mr. Mirza','Mirza Bey'],f:{s:'#c48a5e',h:'#1d1d1d',t:'short',m:1},tr:'sip',q:['A handshake here is a contract.','Burada el sıkışmak sözleşmedir.']},
 {n:['Ms. Defne','Defne Hanım'],f:{s:'#f1c6a4',h:'#7a3b1e',t:'long',g:1},tr:'gel',q:['Spreadsheets first, then tea.','Önce tablolar, sonra çay.']},
 {n:['Mr. Bora','Bora Bey'],f:{s:'#e0b089',h:'#3b2a20',t:'cap'},tr:'hiz',q:['Faster than a storm, quieter than a jockey pump.','Fırtınadan hızlı, jokey pompadan sessiz.']}];
const HQT={gel:['Income +50%','Gelir +%50'],sip:['Branch orders: more often, +20% pay','Şube siparişi: daha sık, +%20 ödeme'],hiz:['Upgrades 25% cheaper','Geliştirme %25 ucuz']};
const hqMgr=i=>MGR[i%MGR.length];
const hqList=()=>{const m=Math.max(S.cnMax||0,S.cn||0),r=[];for(let i=0;i<=m;i++)if(i!==(S.cn||0))r.push(i);return r;};
const hqLv=i=>(S.hq&&S.hq[i])||0;
const hqRef=()=>Math.max(1,S.hqRef||0,income());
const hqCost=i=>{const l=hqLv(i);return Math.max(1e6,hqRef()*240)*Math.pow(1.6,l)*(hqMgr(i).tr==='hiz'?.75:1);};
const hqOne=i=>hqRef()*.06*hqLv(i)*(hqMgr(i).tr==='gel'?1.5:1);
const hqRate=()=>S.hoDone?hqList().reduce((a,i)=>a+hqOne(i),0):0;
const hqTot=()=>hqList().reduce((a,i)=>a+hqLv(i),0);
const hqMgrN=i=>{const m=hqMgr(i);return LL(m.n[0],m.n[1]);};
const HQG=[{t:['Appoint your first branch manager','İlk şube müdürünü ata'],v:()=>hqList().filter(i=>hqLv(i)>0).length,n:1},
 {t:['Raise a branch to level 3','Bir şubeyi 3. seviyeye çıkar'],v:()=>Math.max(0,...hqList().map(hqLv)),n:3},
 {t:['Appoint a manager to every branch','Bütün şubelere müdür ata'],v:()=>hqList().filter(i=>hqLv(i)>0).length,n:()=>hqList().length},
 {t:['Deliver a branch order','Bir şube siparişi teslim et'],v:()=>S.hqDel||0,n:1},
 {t:['Total branch levels: 12','Toplam şube seviyesi: 12'],v:hqTot,n:12},
 {t:['Deliver 3 branch orders','3 şube siparişi teslim et'],v:()=>S.hqDel||0,n:3},
 {t:['Earn from branches (1 hour of income)','Şubelerden kazan (1 saatlik gelir)'],v:()=>S.hqEarn||0,n:()=>hqRef()*3600,m:1},
 {t:['Raise a branch to level 10','Bir şubeyi 10. seviyeye çıkar'],v:()=>Math.max(0,...hqList().map(hqLv)),n:10}];
function hqGoal(){const k=S.hqG||0;if(k<HQG.length)return HQG[k];const r=k-HQG.length;
  return r%2===0?{t:['Total branch levels: '+(12+5*(r/2+1)),'Toplam şube seviyesi: '+(12+5*(r/2+1))],v:hqTot,n:12+5*(r/2+1),cap:()=>hqList().length*10}:{t:['Deliver '+(3+2*((r+1)/2))+' branch orders','Şube siparişi teslim et: '+(3+2*((r+1)/2))],v:()=>S.hqDel||0,n:3+2*((r+1)/2)};}
const hqN=g=>typeof g.n==='function'?g.n():g.n;
const hqRew=()=>hqRef()*400*(1+.25*(S.hqG||0));
let hqOT=200;
let hqSg='';
function hqTick(dt){if(!S.hoDone)return;if(tab==='d'&&dSub==='hq'){const g=hqGoal(),q=(S.hqG||0)+':'+Math.floor(Math.min(1,g.v()/hqN(g))*20)+(S.order?'o':'');if(q!==hqSg){hqSg=q;renderList();}}S.hqRef=Math.max(S.hqRef||0,income());const r=hqRate();if(r>0){const g=r*dt;gain(g);S.hqEarn=(S.hqEarn||0)+g;}
  if(hqList().some(i=>hqLv(i)>0)){hqOT-=dt;if(hqOT<=0){const sip=hqList().some(i=>hqLv(i)>0&&hqMgr(i).tr==='sip');hqOT=(sip?220:330)+Math.random()*150;if(!S.offers.some(o=>o.hq!=null)&&!gameOn)hqOrder();}}}
function hqOrder(){if(!S.prod.some(Boolean))return;const L=hqList().filter(i=>hqLv(i)>0);if(!L.length)return;const i=L[Math.random()*L.length|0],m=hqMgr(i);
  const f=mkOffer({T:180+Math.random()*140});f.pm=1.4+(m.tr==='sip'?.2:0)+.02*hqLv(i);calcOffer(f);f.c='🌍 '+ctryN(i)+' · '+hqMgrN(i);f.hq=i;S.offers.unshift(f);
  toast('🌍 '+LL(ctryN(i)+' branch sent an order: +'+Math.round((f.pm-1)*100)+'% pay. '+hqMgrN(i)+': "'+m.q[0]+'"',ctryN(i)+' şubesinden sipariş: +%'+Math.round((f.pm-1)*100)+' ödeme. '+hqMgrN(i)+': "'+m.q[1]+'"'));}
function hqHtml(){const r=hqRate(),g=hqGoal(),gv=g.v(),gn=hqN(g),ok=gv>=gn,pc=Math.min(100,gv/gn*100);
  let h=`<div class="ipo hqh"><h3 style="margin:0;font-size:17px">👑 ${LL('Holding of ','')}${esc(BNAME())}${LL('',' Holdingi')}</h3><p class="note" style="text-align:left;margin:4px 0 0">${LL('Every country you leave becomes a branch. Appoint a manager: branches earn even while the app is closed.','Ayrıldığın her ülke bir şube olur. Müdür ata: şubeler uygulama kapalıyken de kazanır.')}</p><p style="margin:8px 0 0"><b>${LL('Branch income: ','Şube geliri: ')}${fmtM(r)}/${LL('s','sn')}</b> · ${LL('total earned ','toplam ')}${fmtM(S.hqEarn||0)}</p></div>`;
  h+=`<div class="ipo hqg"><div class="bh"><b>🎯 ${LL('Holding target','Holding hedefi')} ${(S.hqG||0)+1}</b><span class="sm">${GN()}</span></div><p style="margin:4px 0">${LL(g.t[0],g.t[1])}</p><div class="prog"><i style="width:${pc}%"></i></div><p class="note" style="text-align:left">${g.m?fmtM(gv)+' / '+fmtM(gn):Math.min(gv,gn)+' / '+gn}</p><button data-hq="g" ${ok?'':'disabled'}>${ok?LL('Collect ','Ödülü al · ')+fmtM(hqRew()):LL('Reward: ','Ödül: ')+fmtM(hqRew())}</button></div>`;
  h+=hqList().map(i=>{const m=hqMgr(i),l=hqLv(i),c=hqCost(i);
    return `<div class="hqb${l?'':' hqoff'}"><div class="hqf">${face(m.f,56)}</div><div class="hqi"><b>${ctryN(i)} ${LL('branch','şubesi')}</b><small>${hqMgrN(i)} · ${LL(HQT[m.tr][0],HQT[m.tr][1])}</small><div class="hqd">${Array.from({length:10},(_,k)=>`<i class="${k<l?'on':''}"></i>`).join('')}</div><small>${l?fmtM(hqOne(i))+'/'+LL('s','sn'):'“'+LL(m.q[0],m.q[1])+'”'}</small></div>${l>=10?`<span class="hqmax">MAX</span>`:`<button data-hq="${i}" ${S.money<c?'disabled':''}>${l?LL('Upgrade','Geliştir'):LL('Appoint','Ata')}<small>${fmtM(c)}</small></button>`}</div>`;}).join('');
  return h+legHtml();}
function hqAct(v){if(v==='g'){const g=hqGoal();if(g.v()<hqN(g))return;const w=hqRew();gain(w);S.hqG=(S.hqG||0)+1;sfx('win',[20,40]);
    toastNow('🎯 '+LL('Holding target done: +','Holding hedefi tamam: +')+fmtM(w));if(S.hqG===HQG.length)modal(LL('All holding targets done!','Bütün holding hedefleri tamam!'),'',LL('Thank you','Teşekkürler'),'<div class="rl"><div>'+GN()+': "'+LL('I never set targets this big for Erol. Proud of you, '+esc(BNAME())+'.','Erol\'a hiç bu kadar büyük hedef vermemiştim. Gurur duyuyorum '+esc(BNAME())+'.')+'"</div><div>'+LL('Mr. Erol: "I helped. With tea."','Erol Bey: "Ben de yardım ettim. Çayla."')+'</div><div>'+LL('New targets keep coming.','Yeni hedefler gelmeye devam ediyor.')+'</div></div>','g');save();renderList();return;}
  const i=+v;if(!hqList().includes(i)||hqLv(i)>=10)return;const c=hqCost(i);if(S.money<c)return;const first=!hqLv(i);S.money-=c;if(!S.hq)S.hq={};S.hq[i]=hqLv(i)+1;sfx(first?'badge':'buy',20);
  if(first){const m=hqMgr(i);toastNow(hqMgrN(i)+': "'+LL(m.q[0],m.q[1])+'"');}updateUI();save();renderList();}
/* ---- Weekly challenges: 3 tasks (easy/medium/hard), same for everyone each week, chest with cash + weekly decoration ---- */
const WDECO=[['🐈','Factory cat','Fabrika kedisi'],['🌻','Sunflowers','Ayçiçekleri'],['🎈','Balloon bunch','Balon demeti'],['🪴','The flowerpot (key not included)','Saksı (anahtar dahil değil)'],['🏮','Lantern','Fener'],['🦆','Rubber duck pond','Lastik ördek havuzu'],['🚲','Erol\'s bicycle','Erol Bey\'in bisikleti'],['⛱️','Beach umbrella','Plaj şemsiyesi'],['🎐','Wind chime','Rüzgâr çanı'],['🌵','Cactus','Kaktüs'],['🛎️','Reception bell','Resepsiyon zili'],['🍵','Giant tea glass','Dev çay bardağı']];
const wkNo=()=>{const d=new Date(),days=Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5);return Math.floor((days+3)/7);};
const wkLeft=()=>{const d=new Date(),days=Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5),end=(Math.floor((days+3)/7)+1)*7-3;return (end*864e5+d.getTimezoneOffset()*6e4)-d.getTime();};
const wkRng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const WKK=['done','colN','taps','fairs','fdeals','tWon','earned','negUp'];
const WKT=[[{k:'colN',n:25,t:['Press Collect 25 times','Toplaya 25 kez bas']},{k:'done',n:3,t:['Deliver 3 orders','3 sipariş teslim et']},{k:'taps',n:200,t:['Tap the stations 200 times','İstasyonlara 200 kez dokun']},{k:'earned',e:600,t:['Earn 10 minutes of income','10 dakikalık gelir kazan']}],
 [{k:'done',n:8,t:['Deliver 8 orders','8 sipariş teslim et']},{k:'fairs',n:2,a:()=>has('fair'),t:['Join the trade fair twice','Fuara 2 kez katıl']},{k:'fdeals',n:15,a:()=>has('fair'),t:['Make 15 deals at fairs','Fuarlarda 15 anlaşma yap']},{k:'earned',e:1800,t:['Earn 30 minutes of income','30 dakikalık gelir kazan']}],
 [{k:'done',n:15,t:['Deliver 15 orders','15 sipariş teslim et']},{k:'tWon',n:1,a:()=>(S.refs||0)>0,t:['Win a tender','Bir ihale kazan']},{k:'negUp',n:2,a:()=>has('fair'),t:['Raise the price twice at the negotiation table','Pazarlık masasında fiyatı 2 kez artır']},{k:'fdeals',n:30,a:()=>has('fair'),t:['Make 30 deals at fairs','Fuarlarda 30 anlaşma yap']},{k:'earned',e:7200,t:['Earn 2 hours of income','2 saatlik gelir kazan']}]];
function wkTasks(){const r=wkRng(wkNo()*7919),used=[];return WKT.map(pool=>{const o=pool.map((x,i)=>[r(),i]).sort((a,b)=>a[0]-b[0]).map(x=>pool[x[1]]);const t=o.find(x=>(!x.a||x.a())&&!used.includes(x.k))||o.find(x=>!x.a||x.a())||pool[0];used.push(t.k);return t;});}
const wkOn=()=>has('staff');
function wkInit(){const k=wkNo();if(S.wk&&S.wk.k===k)return;const b={};WKK.forEach(x=>b[x]=S[x]||0);S.wk={k,b,inc:Math.max(1,income()),T:wkTasks().map(x=>WKT.findIndex(p=>p.includes(x))*10+WKT[WKT.findIndex(p=>p.includes(x))].indexOf(x)),got:[0,0,0],open:0};wkSig='';}
const wkT=j=>{const c=S.wk.T[j];return WKT[Math.floor(c/10)][c%10];};
const wkN=x=>x.e?S.wk.inc*x.e:x.n;
const wkV=x=>Math.max(0,(S[x.k]||0)-(S.wk.b[x.k]||0));
const wkChest=()=>Math.max(5000,income()*1500);
let wkSig='',wkAcc=0,wkO=false;
function wkTick(dt){if(!wkOn())return;wkInit();wkAcc+=dt;if(wkAcc<1)return;wkAcc=0;
  for(let j=0;j<3;j++){if(S.wk.got[j])continue;const x=wkT(j);if(wkV(x)>=wkN(x)){S.wk.got[j]=1;const g=Math.max(300,income()*60*(j+1));gain(g);sfx('badge',20);toast('📅 '+LL('Weekly task done: ','Haftalık görev tamam: ')+LL(x.t[0],x.t[1])+' · +'+fmtM(g)+(S.wk.got.every(Boolean)?' · '+LL('The weekly chest is ready!','Haftalık sandık hazır!'):''));save();}}
  wkUI();}
function wkUI(){const b=$('wkBox');if(!b)return;if(!wkOn()||!S.wk){b.style.display='none';return;}b.style.display='';
  const T=[0,1,2].map(wkT),V=T.map(wkV),all=S.wk.got.every(Boolean),d=WDECO[S.wk.k%WDECO.length],lh=Math.max(0,wkLeft()/36e5);
  const sig=[S.wk.k,S.wk.got.join(''),S.wk.open,V.map((v,j)=>Math.floor(Math.min(1,v/wkN(T[j]))*20)).join(','),Math.floor(lh),LANG,wkO].join('|');if(sig===wkSig)return;wkSig=sig;const op=wkO||(all&&!S.wk.open);
  const lv=[LL('Easy','Kolay'),LL('Medium','Orta'),LL('Hard','Zor')];
  b.innerHTML=`<button class="bh wkh" data-wkh="1" aria-expanded="${op}"><b>📅 ${LL('Weekly tasks','Haftalık görevler')}</b><span class="sm">${S.wk.got.filter(Boolean).length}/3 · ${lh>=24?Math.floor(lh/24)+LL(' d left',' gün'):Math.ceil(lh)+LL(' h left',' saat')} ${op?'▴':'▾'}</span></button>`;if(!op)return;b.innerHTML+=
   T.map((x,j)=>{const n=wkN(x),v=Math.min(V[j],n);return `<div class="wkt${S.wk.got[j]?' ok':''}"><span class="wkl">${S.wk.got[j]?'✓':lv[j]}</span><div><p>${LL(x.t[0],x.t[1])}</p><div class="prog"><i style="width:${v/n*100}%"></i></div><small>${x.e?fmtM(v)+' / '+fmtM(n):Math.floor(v)+' / '+n}</small></div></div>`;}).join('')+
   `<div class="wkc"><span class="wkd">${S.wk.open?'✓':'🎁'}</span><div><b>${LL('Weekly chest','Haftalık sandık')}</b><small>${S.wk.open?LL('Opened. New tasks next Monday.','Açıldı. Yeni görevler pazartesi.'):LL('Big cash + this week\'s decoration: ','Büyük nakit + bu haftanın süsü: ')+d[0]+' '+LL(d[1],d[2])}</small></div>${S.wk.open?'':`<button data-wk="open" ${all?'':'disabled'}>${LL('Open','Aç')}</button>`}</div>`;}
function wkOpen(){if(!S.wk||S.wk.open||!S.wk.got.every(Boolean))return;S.wk.open=1;S.wkN=(S.wkN||0)+1;const g=wkChest(),d=WDECO[S.wk.k%WDECO.length],di=S.wk.k%WDECO.length;if(!S.wdeco)S.wdeco=[];const nw=!S.wdeco.includes(di);if(nw)S.wdeco.push(di);gain(g*(nw?1:1.5));sfx('fanfare');wkSig='';wkUI();drawScene();
  modal(LL('Weekly chest!','Haftalık sandık!'),'',LL('Great','Harika'),'<div class="rl"><div><b>+'+fmtM(g*(nw?1:1.5))+'</b></div><div style="font-size:40px;line-height:1.2">'+d[0]+'</div><div>'+(nw?LL('New decoration for the yard: ','Bahçeye yeni süs: ')+LL(d[1],d[2]):LL('You already have this decoration: +50% extra cash instead.','Bu süs sende zaten var: yerine %50 fazla nakit.'))+'</div><div>'+LL('Mr. Erol: "I put it right next to my chair. For the factory, of course."','Erol Bey: "Hemen sandalyemin yanına koydum. Fabrika için tabii."')+'</div></div>');save();}
function wkDecoSvg(){return (S.wdeco||[]).map((di,k)=>`<text x="${236+(k%8)*15}" y="${192+Math.floor(k/8)*0}" font-size="13" text-anchor="middle">${WDECO[di][0]}</text>`).join('');}
$('wkBox').addEventListener('click',e=>{if(e.target.closest('[data-wkh]')){wkO=!wkO;sfx('tap');wkUI();return;}const b=e.target.closest('[data-wk]');if(b&&!b.disabled)wkOpen();});
/* ---- Collection album: badges, outfits, decorations, story + branch managers ---- */
let aSub='ph';
const TRx=x=>LANG==='tr'?(TRD[x]||x):x;
function colSecs(){const out=[];Object.keys(OUT).forEach(k=>OUT[k].forEach(o=>out.push({ic:k==='hat'?'🎩':k==='glasses'?'👓':'👔',n:TRx(o[1]),ok:o[2](),h:o[3]?TRx(o[3]):''})));
  const wk=wkNo();
  return [{k:'ach',ic:'🏅',t:LL('Badges','Rozetler'),it:ACH.map((a,i)=>({ic:'★',n:TRx(a[0]),ok:S.ach.includes(i),h:TRx(a[1])}))},
   {k:'out',ic:'🎩',t:LL("Mr. Erol's wardrobe","Erol Bey'in gardırobu"),it:out},
   {k:'deco',ic:'🌳',t:LL('Decorations','Süsler'),it:DECO.map((d,i)=>({ic:'🌳',n:TRx(d.n),ok:hasD(i),h:LL('Buy in the Style tab: ','Stil sekmesinde satın al: ')+fmtM(d.c)})).concat(WDECO.map((d,i)=>{const w=((i-wk%WDECO.length)+WDECO.length)%WDECO.length;return {ic:d[0],n:LL(d[1],d[2]),ok:(S.wdeco||[]).includes(i),h:LL('Weekly chest ','Haftalık sandık ')+(w===0?LL('· this week!','· bu hafta!'):LL('· in '+w+' weeks','· '+w+' hafta sonra'))};}))},
   {k:'sto',ic:'📖',t:LL('Story & managers','Hikâye ve müdürler'),it:STORY.map((c,i)=>({ic:'📖',n:TRx(c.t),ok:S.story.includes(i)||(S.stoK||[]).includes(i),h:i===STORY.length-1?LL('Finish the megaproject','Megaprojeyi bitir'):LL('Unlocks as you progress','İlerledikçe açılır')})).concat([{ic:'🔑',n:LL('The key','Anahtar'),ok:!!(S.hoDone||S.leg),h:LL('After the megaproject finale','Megaproje finalinden sonra')}],MGR.map((m,j)=>{const met=(S.mgrK||[]).includes(j)||Object.keys(S.hq||{}).some(i=>+i%MGR.length===j&&hqLv(+i)>0);return {ic:'👤',n:LL(m.n[0],m.n[1]),ok:met,h:S.hoDone?LL('Appoint at the '+ctryN(j)+' branch','Holding › '+ctryN(j)+' şubesine ata'):LL('Holding opens after the finale','Holding finalden sonra açılır')};}))}];}
const colPct=L=>{let a=0,n=0;L.forEach(s=>s.it.forEach(x=>{n++;if(x.ok)a++;}));return n?a/n:0;};
const colRew=m=>Math.max(5000,(typeof hqRef==='function'?hqRef():income())*m);
function colHtml(){const L=colSecs(),p=colPct(L),R=S.colR||{},P=S.colP||0,gold=!!S.colGold;
  const ms=[25,50,75,100];const nx=ms.find(x=>x>P);const can=nx&&p*100>=nx-1e-9;
  let h=`<div class="ipo colh${gold?' gold':''}"><div class="bh"><b>📚 ${LL('Collection','Koleksiyon')}</b><span class="sm">%${Math.floor(p*100)}</span></div><div class="prog"><i style="width:${p*100}%"></i></div><div class="colms">${ms.map(x=>`<span class="${P>=x?'on':p*100>=x?'rd':''}">%${x}</span>`).join('')}</div>${can?`<button data-colp="${nx}">${LL('Collect %'+nx+' reward · ','%'+nx+' ödülünü al · ')}${fmtM(colRew(300*nx/25))}</button>`:''}${gold?`<p class="note" style="text-align:left">🖼️ ${LL('Golden frame: you completed everything!','Altın çerçeve: her şeyi tamamladın!')}</p>`:''}</div>`;
  h+=L.map(s=>{const a=s.it.filter(x=>x.ok).length,n=s.it.length,full=a===n,got=R[s.k];
    return `<div class="ipo cols${got?' gold':''}"><div class="bh"><b>${s.ic} ${s.t}</b><span class="sm">${a}/${n}${got?' 🏆':''}</span></div>${full&&!got?`<button data-colr="${s.k}">${LL('Section complete! Collect ','Bölüm tamam! Ödülü al · ')}${fmtM(colRew(900))}</button>`:''}<div class="colg">${s.it.map(x=>`<div class="coli${x.ok?' ok':''}"><span>${x.ok?x.ic:'🔒'}</span><div><b>${esc(x.n)}</b>${x.ok?'':`<small>${esc(x.h)}</small>`}</div></div>`).join('')}</div></div>`;}).join('');
  return h;}
function aBar(){return `<div class="subt"><button class="${aSub==='ph'?'on':''}" data-asub="ph">${LL('Photos','Fotoğraflar')}</button><button class="${aSub==='col'?'on':''}" data-asub="col">${LL('Collection','Koleksiyon')}${colReady()?'<i></i>':''}</button></div>`;}
function colReady(){const L=colSecs(),R=S.colR||{},p=colPct(L),P=S.colP||0,nx=[25,50,75,100].find(x=>x>P);return (nx&&p*100>=nx)||L.some(s=>!R[s.k]&&s.it.every(x=>x.ok));}
const COLL=()=>[[N,"Ms. Gülgün, every badge, every suit, every decoration. The collection is complete!","Gülgün Hanım, bütün rozetler, bütün takımlar, bütün süsler. Koleksiyon tamam!"],[GU,"Erol, you also collected forty-two tea glasses in the office.","Erol, ofiste kırk iki çay bardağı da biriktirdin."],[N,"Those are for guests.","Onlar misafirler için."],[GU,"We have never had forty-two guests.","Hiç kırk iki misafirimiz olmadı."],[N,"Not yet! ...Well done, "+esc(BNAME()||LL('boss','patron'))+". A golden frame for the album.","Henüz! ...Aferin "+esc(BNAME()||'patron')+". Albüme altın çerçeve."]];
function colAct(b){if(b.dataset.asub){aSub=b.dataset.asub;sfx('tap');renderList();return true;}
  if(b.dataset.colr){const k=b.dataset.colr,s=colSecs().find(x=>x.k===k);if(!s||!s.it.every(x=>x.ok))return true;if(!S.colR)S.colR={};if(S.colR[k])return true;S.colR[k]=1;const g=colRew(900);gain(g);sfx('win',[20,40]);toastNow('🏆 '+s.t+LL(' complete: +',' tamam: +')+fmtM(g));save();renderList();return true;}
  if(b.dataset.colp){const x=+b.dataset.colp;if(x<=(S.colP||0)||colPct(colSecs())*100<x)return true;S.colP=x;const g=colRew(300*x/25);gain(g);sfx('badge',20);toastNow('📚 '+LL('Collection %'+x+': +','Koleksiyon %'+x+': +')+fmtM(g));
    if(x===100&&!S.colGold){S.colGold=1;epSc={e:0,L:COLL(),j:0,ch:LL('Collection','Koleksiyon'),t:LL('The collector','Koleksiyoncu'),btn:LL('Golden frame!','Altın çerçeve!')};epLine();$('story').classList.add('on');sfx('fanfare');}save();renderList();return true;}
  return false;}
/* ---- Legend restart (new game+): progress resets, collection stays, production x2 per star ---- */
const legStars=n=>n>5?'★×'+n:'★'.repeat(n);
let legArm=0;
const legArmed=()=>Date.now()-legArm<12000;
function legUI(){const e=$('legS');if(!e)return;const n=S.leg||0;e.style.display=n?'':'none';e.textContent=n?LL('Legend ','Efsane ')+legStars(n):'';}
function legHtml(){const n=(S.leg||0)+1;return `<div class="ipo legc"><div class="bh"><b>⭐ ${LL('Start over as a legend','Efsane olarak baştan başla')}</b><span class="sm">${legStars(n)}</span></div><p style="margin:6px 0">${LL('Go back to the first workshop. Production is ','İlk atölyeye dön. Üretim kalıcı ')}<b>×${2**n}</b>${LL(' forever.',' olur.')}</p><p class="note" style="text-align:left"><b>${LL('Stays: ','Kalır: ')}</b>${LL('badges, wardrobe, decorations, album and collection.','rozetler, gardırop, süsler, albüm ve koleksiyon.')}<br><b>${LL('Starts over: ','Sıfırlanır: ')}</b>${LL('cash, departments, staff, products, stocks, countries, story and Holding.','para, bölümler, ekip, ürünler, hisseler, ülkeler, hikâye ve Holding.')}</p><div class="nbtn"><button class="ghost" data-leg="bk">${LL('Back up first','Önce yedek al')}</button><button data-leg="go" ${S.order?'disabled':''}>${S.order?LL('Finish the order first','Önce siparişi bitir'):legArmed()?LL('Sure? Tap again','Emin misin? Tekrar dokun'):LL('Start over','Baştan başla')}</button></div></div>`;}
/* outfits, chapters and managers already seen are remembered, so the collection never goes backwards */
Object.keys(OUT).forEach(k=>OUT[k].forEach(o=>{const f=o[2];o[2]=()=>(S.outK||[]).includes(o[0])||f();}));
function legState(){const n=fresh(),had=[];Object.keys(OUT).forEach(k=>OUT[k].forEach(o=>{if(o[3]&&o[2]())had.push(o[0]);}));
  ['ach','out','deco','oseen','alb','wdeco','wk','wkN','colR','colP','colGold','boss','dy','snd','mus','amb','guideDone','intro','pileTip','optCat','optGp','gpN','catN','evSeen','seaSeen','nyS','nyG','bkLast','eq','bestFair'].forEach(k=>{if(S[k]!==undefined)n[k]=S[k];});
  n.leg=(S.leg||0)+1;n.legHi=1;n.life=1;n.money=1000;n.outK=had;n.stoK=[...new Set((S.stoK||[]).concat(S.story))];
  n.mgrK=MGR.map((_,j)=>j).filter(j=>(S.mgrK||[]).includes(j)||Object.keys(S.hq||{}).some(i=>+i%MGR.length===j&&S.hq[i]>0));
  wkCarry(n);return n;}
/* keep this week's progress, but size earning goals for a factory that starts small again */
function wkCarry(n){if(!S.wk)return;const b={};WKK.forEach(x=>b[x]=(n[x]||0)-((S[x]||0)-(S.wk.b[x]||0)));n.wk=Object.assign({},S.wk,{b});const inc=Math.min(S.wk.inc,50);if(inc<S.wk.inc){b.earned=(n.earned||0)-((S.earned||0)-(S.wk.b.earned||0))*inc/S.wk.inc;n.wk.inc=inc;}}
function legGo(){if(!S.hoDone||S.order||hoOn)return;const n=legState();S=n;albMs('leg'+n.leg);store.set('pompaFab',JSON.stringify(S));idbSave(true);noSave=true;window.scrollTo(0,0);setTimeout(()=>location.reload(),400);}
function legAct(v){if(v==='bk'){bkShare();return;}if(S.order)return;
  if(!legArmed()){gApprove(LL('Start over as a legend?','Efsane olarak baştan başla?'),LL('Back to the dusty workshop? Erol already put the kettle on. The collection stays with us, the rest starts over.','Tozlu atölyeye mi dönüyoruz? Erol çaydanlığı koydu bile. Koleksiyon bizde kalır, gerisi sıfırdan.'),()=>{legArm=Date.now();renderList();setTimeout(()=>{if(!legArmed()&&dSub==='hq'&&tab==='d')renderList();},12100);});return;}
  legArm=0;legGo();}
function legTick(){if(!S.legHi||!freeScene()||epSc)return;S.legHi=0;sfx('fanfare');save();
  modal(LL('Legend ','Efsane ')+legStars(S.leg),'',LL('Here we go again','Haydi baştan'),'<div class="rl"><div>'+LL('Mr. Erol: "This workshop smells the same! And look, my first tea glass."','Erol Bey: "Atölye aynı kokuyor! Bak, ilk çay bardağım da burada."')+'</div><div>'+GN()+': "'+LL('You never washed it, Erol.','Onu hiç yıkamamıştın Erol.')+'"</div><div><b>'+LL('Production ×'+2**S.leg+' forever','Üretim kalıcı ×'+2**S.leg)+'</b></div></div>');}
/* ---- Daily gift calendar: 7 boxes, a missed day never sets you back ---- */
let giftOn=false;
const GIFM=[1,2,3,4,5,6,15],GIFB={2:1,4:1};
const giftDue=()=>!!(S.dy&&S.dy.d&&S.dy.d!==dstr(new Date()));
const giftCash=i=>Math.max(500*GIFM[i],income()*90*GIFM[i]);
const GIFQ=[["I packed this one myself. That is why it has so much tape.","Bunu ben paketledim. O kadar bant o yüzden."],["The big box! No, the key is not in there. I checked.","Büyük kutu! Yok, anahtar içinde değil. Baktım."],["Seven days! I once came to work seven days in a row too. By accident.","Yedi gün! Ben de bir kere yedi gün üst üste işe gelmiştim. Yanlışlıkla."]];
function giftBox(i,o,now){const big=i===6;return `<${i===now?'button data-gift="open"':'div'} class="gfb${i<o?' got':i===now?' now':''}${big?' big':''}"><small>${LL('Day ','')}${i+1}${LL('','. gün')}</small><span>${i<o?'✓':big?'🎁🎁':'🎁'}</span><small>${GIFB[i]?LL('Cash + ×2','Nakit + ×2'):big?LL('Big box','Büyük kutu'):LL('Cash','Nakit')}</small></${i===now?'button':'div'}>`;}
function giftShow(){if(giftOn)return;giftOn=true;const i=(S.dy.s||0)%7,d=document.createElement('div');d.className='modal on gfm';
  const draw=(o,now,msg)=>{d.innerHTML=`<div class="box"><h2>${LL('Daily gift','Günlük hediye')}</h2><p>${msg||LL('Tap today\'s box.','Bugünkü kutuya dokun.')}</p><div class="gfg">${Array.from({length:7},(_,k)=>giftBox(k,o,now)).join('')}</div>${now<0?`<button data-gift="ok">${LL('Great','Harika')}</button>`:`<p class="note">${LL('If you miss a day, you continue where you left off.','Bir gün kaçırırsan kaldığın yerden devam edersin.')}</p>`}</div>`;};
  draw(i,i);document.body.appendChild(d);sfx('pop');
  d.addEventListener('click',e=>{const b=e.target.closest('[data-gift]');if(!b)return;
    if(b.dataset.gift==='open'&&giftDue()){const g=giftCash(i);S.dy={d:dstr(new Date()),s:(S.dy.s||0)+1};gain(g);let m='<b>+'+fmtM(g)+'</b>';if(GIFB[i]){boostUp(2,120);m+=LL(' and production ×2 for 2 minutes',' ve 2 dakika üretim ×2');}
      if(i===6){const q=GIFQ[Math.floor(S.dy.s/7)%GIFQ.length];m+='<br>'+LL('Mr. Erol: "'+q[0]+'"','Erol Bey: "'+q[1]+'"');}
      sfx(i===6?'fanfare':'win',[20,40]);draw(i+1,-1,m);updateUI();save();return;}
    giftOn=false;d.remove();sfx('tap');});}
function giftTick(){if(giftOn||hoOn||epSc||!giftDue()||document.hidden||!$('splash').classList.contains('out')||!freeScene()||$('story').classList.contains('on')||$('bubble').classList.contains('on')||(S.order&&S.order.stage==='test'))return;giftShow();}
/* ---- Whisper at the negotiation table: once per customer, Gülgün is always right ---- */
const WHE=[["Offer him tea. Nobody says no after tea.","Çay söyle. Çaydan sonra kimse hayır diyemez."],["I would ask for double. That is why they don't let me sit there.","Ben olsam iki katını isterdim. O yüzden beni masaya oturtmuyorlar."],["Tell him about the lost key. Maybe he feels sorry for us.","Kayıp anahtarı anlat. Belki bize acır."],["Look at his shoes. No idea why, but I read it somewhere.","Ayakkabılarına bak. Nedenini bilmiyorum, bir yerde okumuştum."],["Smile! Not that much.","Gülümse! O kadar da değil."]];
function negTip(){const f=neg.f;let k=0,t=f.pm+.10;while(t<=neg.cap){k++;t+=.10;}
  let p;if(k>0)p=LL('Raise the price '+(k===1?'once':k+' times')+', they will agree.','Fiyatı '+k+' kez artır, kabul ederler.');
  else{const c=Math.min(neg.cap,(f.pm+neg.cap)/2+.01);p=neg.pat>1&&c>f.pm+.004?LL('They won\'t give 10%, but ask once: they will meet you halfway.','%10 vermezler ama bir kez iste, ortada buluşurlar.'):LL('Don\'t push the price, accept it.','Fiyatı zorlama, kabul et.');}
  const x=neg.ext?'':neg.P.ext?LL('You can ask for more time, they don\'t mind.','Ek süre isteyebilirsin, sorun etmezler.'):LL('Don\'t ask for more time, they are in a hurry.','Sakın ek süre isteme, aceleleri var.');
  const q=WHE[Math.random()*WHE.length|0];return {p,x,e:LL(q[0],q[1])};}
const negTipHtml=()=>{const w=neg.tip;return w&&(w.p||w.x)?`<div class="ntip">🤫 <b>${GN()}:</b> ${[w.p,w.x].filter(Boolean).join(' ')}<br><b>${LL('Mr. Erol','Erol Bey')}:</b> ${w.e}</div>`:'';};
const N='erol';
const STORY=[
 {t:'A Workshop and a Dream',c:()=>S.lv[0]>0,l:[[N,"Ms. Gülgün and I opened this dusty workshop together. We built one pump a week."],[GU,"You built one, Erol. I did the books, the orders and the paint."],[N,"We will build a hundred! ...A day. Maybe. Let's start with one."],[N,"Rule one at Pumpz: pumps are green. Except fire pumps, those are red. Rule two: there are only two rules."]]},
 {t:'The First Big Customer',c:()=>stageIdx()>=1,l:[[N,"A hotel chain called! They want pumps for twelve hotels!"],[N,"I said yes before asking the price. That's called leadership."],[0,"Boss, we have two machines and one of them is the coffee maker."],[N,"Then we buy more machines. The coffee maker stays."]]},
 {t:'Red Means Serious',c:()=>S.prod[2],l:[[N,"Our first fire pump set! Red, because firefighters like red."],[1,"It passed the pressure test on the first try."],[N,"I knew it would. I was standing right next to it, being supportive."]]},
 {t:'Enter IT Metin',c:()=>S.emp[6],l:[[6,"Who set the admin password to 'erol123'?"],[N,"Nobody. Also it's 'erol1234' now. Much safer."],[6,"...I'm resetting everything."]]},
 {t:'The Rival Appears',c:()=>stageIdx()>=2,l:[[N,"A rival company copied our booth at the fair! Same tie, same mustache!"],[N,"Fine, mustaches are common. But the TIE!"],[N,"We beat them the honest way: better pumps and more coffee."]]},
 {t:'Counsel Has Arrived',c:()=>S.emp[7],l:[[7,"Mr. Erol, I reviewed our contracts. One of them is written on a napkin."],[N,"That was a very official napkin."],[7,"From now on every deal goes through me. Every. Single. One."],[N,"...Can I still sign the birthday cards?"],[7,"Those too."]]},
 {t:'Pumps Across the Country',c:()=>stageIdx()>=3,l:[[N,"Every city has a Pumpz now. Even the one with no water. They use it for decoration."],[7,"Our order book is full for six months."],[6,"And the servers survived. Barely."],[N,"Team, I'm proud of you. Lunch is on the company! Begüm, is that legal?"],[7,"Yes, Mr. Erol."]]},
 {t:'Ringing the Bell',c:()=>S.ipo>=1,l:[[N,"I rang the stock exchange bell! Then I rang it again. They asked me to stop."],[N,"We are a public company now. Every decision is watched. So I will make fewer decisions."],[7,"That is... actually wise, Mr. Erol."]]},
 {t:"The World's Best Boss?",c:()=>stageIdx()>=4,l:[[N,"Pumps on five continents. And maybe, just maybe, a statue of me."],[7,"No statues without a permit, Mr. Erol."],[6,"I already 3D-printed one. Small, though."],[N,"The real treasure was the team we built along the way. And the money. Mostly the team!"],[N,"The end? No! Keep growing. I'll be in my office. Napping. Strategically."]]},
 {t:'The Real Boss',c:()=>S.gq1,l:[[N,"Team, a small announcement. I am the general manager."],[GU,"And I am the owner. Good morning, everyone."],[N,"...Good morning, Ms. Gülgün. My love. Ms. Gülgün."],[0,"Ms. Gülgün is the boss? Since when?"],[GU,"Since day one, Rıza. Erol just has the bigger office."]]}];
STORY.push({t:'The Grand Opening',c:()=>false,l:[[N,"Ladies and gentlemen, welcome to the world's largest fire pump station!"],[GU,"Twelve giant pumps, one world record, and not a single napkin contract."],[0,"I remember when we had two machines and one was the coffee maker."],[1,"Flow, pressure, certificates: all perfect. I checked twice."],[7,"Every signature is legal. Even Mr. Erol's."],[N,"Ms. Gülgün... my love... we really built this, didn't we?"],[GU,"We did, Erol. Together. From one pump a week to this."],[N,"The end? No! Keep growing. But first, cake. Begüm, is cake legal?"],[7,"Yes, Mr. Erol."]]});
/* ---- Erol & Gülgün scenes at the end of an episode ---- */
var epSc=null;
const EPS=[
 [[N,"Ms. Gülgün, all eleven targets! Did you see how I managed that?","Gülgün Hanım, on bir hedefin hepsi tamam! Nasıl yönettiğimi gördünüz mü?"],[GU,"I saw how the team managed it. You managed the biscuits.","Ekibin nasıl yönettiğini gördüm. Sen bisküvileri yönettin."],[N,"Biscuits are morale, my love... I mean, Ms. Gülgün.","Bisküvi moraldir hayatım... yani Gülgün Hanım."],[GU,"Well deserved, everyone. The biscuits stay.","Hepiniz hak ettiniz. Bisküviler kalıyor."]],
 [[N,"I wore my lucky tie today. That's why we hit the targets.","Bugün uğurlu kravatımı taktım. Hedefleri o yüzden tutturduk."],[GU,"You wore it last quarter too. We missed two.","Geçen çeyrek de takmıştın. İkisini kaçırdık."],[N,"It was in the wash. Spiritually.","O zaman yıkamadaydı. Manevi olarak."],[GU,"Fine. Keep the tie, Erol.","Peki. Kravat kalsın Erol."]],
 [[GU,"Targets done. Erol, did you check the numbers?","Hedefler tamam. Erol, rakamlara baktın mı?"],[N,"Twice. Once with tea, once with more tea.","İki kere. Bir çayla, bir de bir çay daha ile."],[GU,"Then I'll check a third time... They're right. Well done, everyone.","O zaman ben üçüncü kez bakayım... Doğru. Herkesin eline sağlık."],[N,"See? Tea works.","Gördünüz mü? Çay işe yarıyor."]],
 [[N,"Remember when this place had one machine and one key?","Burada tek makine, tek anahtar varken hatırlıyor musun?"],[GU,"And you lost the key on the first day.","Sen de anahtarı ilk gün kaybetmiştin."],[N,"I didn't lose it. I hid it somewhere very safe.","Kaybetmedim. Çok güvenli bir yere sakladım."],[GU,"It's still very safe. We never found it.","Hâlâ çok güvenli. Hiç bulamadık."]],
 [[N,"I prepared a forty-slide presentation for this success.","Bu başarı için kırk slaytlık bir sunum hazırladım."],[GU,"Show me slide one.","İlk slaydı göster."],[N,"It says: 'Thank you, Ms. Gülgün.'","Şöyle yazıyor: 'Teşekkürler Gülgün Hanım.'"],[GU,"Then we can skip the other thirty-nine. Thank you, Erol.","O zaman kalan otuz dokuzunu atlayalım. Asıl ben teşekkür ederim Erol."]],
 [[N,"Big day! Shall we celebrate with dinner, my love? I mean... a business dinner, Ms. Gülgün.","Büyük gün! Akşam yemeğiyle kutlayalım mı hayatım? Yani... iş yemeği, Gülgün Hanım."],[GU,"A business dinner where you order dessert first?","Önce tatlı söylediğin bir iş yemeği mi?"],[N,"Strategic dessert. Very corporate.","Stratejik tatlı. Çok kurumsal."],[GU,"Fine. But the whole team comes too.","Peki. Ama bütün ekip de geliyor."]],
 [[N,"Customers say our pumps are as reliable as my mustache.","Müşteriler pompalarımızın bıyığım kadar güvenilir olduğunu söylüyor."],[GU,"Your mustache needed a trim three times this month.","Bıyığın bu ay üç kez bakıma girdi."],[N,"Maintenance! Just like a good pump.","Periyodik bakım! Tıpkı iyi bir pompa gibi."],[GU,"Then let's give the pumps the same care.","O zaman pompalara da aynı özeni gösterelim."]],
 [[GU,"Erol, have you seen my glasses?","Erol, gözlüğümü gördün mü?"],[N,"They're on your head, Ms. Gülgün. Where they always are.","Başınızın üstünde Gülgün Hanım. Hep olduğu yerde."],[GU,"Good, now I can read the report... Every target done. I'm impressed.","Güzel, şimdi raporu okuyabilirim... Bütün hedefler tamam. Etkilendim."],[N,"I'm framing that sentence.","Bu cümleyi çerçeveletiyorum."]]];
function playEp(e){const k=(e-1)%EPS.length,L=EPS[k].concat([[GU,"Reward: +10% production forever. On to Episode "+(e+1)+".","Ödül: kalıcı +%10 üretim. Sırada Bölüm "+(e+1)+" var."]]);epSc={e,L,j:0};epLine();$('story').classList.add('on');sfx('win',[30,50,30]);}
function epLine(){const ln=epSc.L[epSc.j];$('sCh').textContent=epSc.ch||LL('Episode ','Bölüm ')+epSc.e;$('sT').textContent=epSc.t||LL('Targets complete!','Hedefler tamam!');$('sAv').innerHTML=avatar(ln[0]);$('sWho').textContent=ln[0]===N?LL('Mr. Erol','Erol Bey'):GN();
  const p=$('sTx');p.textContent=LL(ln[1],ln[2]);p.style.animation='none';void p.offsetWidth;p.style.animation='';$('sPg').textContent=(epSc.j+1)+' / '+epSc.L.length;$('sNext').textContent=epSc.j<epSc.L.length-1?LL('Next','Devam'):(epSc.btn||LL('Thank you, Ms. Gülgün','Teşekkürler, Gülgün Hanım'));}
function epNext(){epSc.j++;if(epSc.j>=epSc.L.length){const th=epSc.then;$('story').classList.remove('on');epSc=null;save();if(th)th();}else{sfx('tap');epLine();}}
let stOn=null;
function avatar(w){return w===GU?gSvg(64,104):w===N?`<svg viewBox="-50 -158 100 163">${erol()}</svg>`:face(EMPS[w].f,64);}
function showLine(){const c=STORY[stOn.i],ln=c.l[stOn.j];$('sCh').textContent='Chapter '+(stOn.i+1);$('sT').textContent=c.t;
  $('sAv').innerHTML=avatar(ln[0]);$('sWho').textContent=ln[0]===N?'Mr. Erol':ln[0]===GU?GN():EMPS[ln[0]].n;const p=$('sTx');p.textContent=ln[1];p.style.animation='none';void p.offsetWidth;p.style.animation='';
  $('sPg').textContent=(stOn.j+1)+' / '+c.l.length;$('sNext').textContent=stOn.j<c.l.length-1?'Next':'Close';}
function playStory(i){stOn={i,j:0};showLine();$('story').classList.add('on');sfx('pop');}
$('sNext').addEventListener('click',()=>{if(epSc){epNext();return;}if(!stOn)return;stOn.j++;if(stOn.j>=STORY[stOn.i].l.length){$('story').classList.remove('on');if(!S.story.includes(stOn.i)){S.story.push(stOn.i);save();}stOn=null;if(tab==='a')renderList();}else{sfx('tap');showLine();}});
function checkStory(){if(stOn||epSc||gameOn||ordBusy()||$('modal').classList.contains('on')||$('bubble').classList.contains('on'))return;const i=STORY.findIndex((c,k)=>!S.story.includes(k)&&c.c());if(i>=0)playStory(i);}
let achAcc=0,pvAcc=0;function checkAch(){if(has('style'))Object.values(OUT).flat().forEach(o=>{if(o[3]&&o[2]()&&!S.oseen.includes(o[0])){S.oseen.push(o[0]);toast('New outfit for Mr. Erol: '+o[1]+' (Style tab)');if(tab==='s')renderList();}});ACH.forEach((a,i)=>{if(!S.ach.includes(i)&&a[2]()){S.ach.push(i);toast('Badge earned: '+a[0]+' · production +5%');sfx('badge',[20,40,20]);if(tab==='a')renderList();}});}
const dstr=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
function daily(){questsCheck();if(S.dy.d)return;S.dy={d:dstr(new Date()),s:1};const g=Math.max(500,income()*90);if(!RET)RET={b0:S.money,lines:[],sec:0};gain(g);retAdd('Daily bonus (day 1): +'+fmtM(g));save();}

/* ---------- main loop ---------- */
let lastT=performance.now(),saveAcc=0,lastStage=stageIdx();
function updateUI(){$('money').textContent=fmtM(S.money);$('moneyBox').classList.toggle('debt',S.money<0);{const ob=S.order&&S.order.done<S.order.need,ex=expenses(),w=fmt(rate())+LL(' work/s',' iş/sn'),t=ob?(ex>0?w+' · '+LL('on order · costs −','siparişte · gider −')+fmtM(ex)+LL('/s','/sn'):w+' · '+LL('on order','siparişte')):w+' · '+LL('net ','net ')+fmtM(netInc())+LL('/s','/sn');const r=$('rate');if(r.textContent!==t)r.textContent=t;r.classList.toggle('neg',ob&&ex>0);}
  const st=stageIdx();$('stage').textContent=STAGES[st][1];legUI();
  if(st<STAGES.length-1){const a=stT(st),z=stT(st+1),p=Math.min(1,(S.life-a)/(z-a));$('prog').style.width=p*100+'%';$('plab').textContent='Next: '+STAGES[st+1][1];$('ppct').textContent=Math.floor(p*100)+'%';}
  else{$('prog').style.width='100%';$('plab').textContent='You made it to the top!';$('ppct').textContent='';}
  const bt=$('boostTag');if(boosting()){bt.style.display='block';bt.textContent='Production ×'+S.bx+' · '+Math.ceil(S.bt)+' s';}else bt.style.display='none';
  const belt=$('belt');if(belt){const r=rate();belt.style.animationPlayState=r>0?'running':'paused';belt.style.animationDuration=Math.max(.5,3/(1+Math.log10(1+r)))+'s';}
  orderUI();updateButtons();}

function tick(){const now=performance.now(),dt=Math.min(1,(now-lastT)/1000);lastT=now;
  produce(rate()*dt);S.money-=expenses()*dt;if(S.money<0&&S.pile){for(let i=0;i<6&&S.money<0;i++){const k=Math.min(S.pile[i]||0,-S.money);S.pile[i]-=k;S.money+=k;}}
  if(S.money<0){S.money+=S.money*.0004*dt;S.wasDebt=1;const lim=Math.max(3000,income()*900);
    if(S.money<-lim)S.money=-lim;}
  else if(S.wasDebt){S.wasDebt=0;S.surv=1;toast('Out of debt! The bank loan is paid off.');}
  if(S.brk){S.brk.t-=dt;if(S.brk.t<=0){S.brk=null;renderList();}}
  if(S.cmT>0){S.cmT-=dt;if(S.cmT<=0)S.costMul=1;}
  mkAcc+=dt;if(mkAcc>=2){mkTick(mkAcc);mkAcc=0;}
  if(S.bt>0){S.bt=Math.max(0,S.bt-dt);if(!S.bt)S.bx=1;}
  orderTick(dt);evTick(dt);
  if(!$('bubble').classList.contains('on')){S.nextEvent-=dt;if(S.nextEvent<=0&&S.life>300&&!ordBusy()&&slotFree()){slotTake();if(S.emp[0]&&Math.random()<.25&&coffeeStart(false)){}else{const se=STAFF_EV.filter(x=>S.emp[x[0]]);if(se.length&&Math.random()<.4){const x=se[Math.random()*se.length|0];say(x[1],x[2],x[3]);}else{const ev=EVENTS[Math.random()*EVENTS.length|0];if(ev.run)ev.run();else say(ev.t,ev.b,ev.f);}}S.nextEvent=100+Math.random()*100;}}
  else{bubbleTimer-=dt;if(bubbleTimer<=0)closeB();}
  const st=stageIdx();if(st>lastStage){lastStage=st;albMs('st'+st);drawScene();modal('You are now a '+STAGES[st][1]+'!',LL('Mr. Erol: "I told you so! I built this company." Ms. Gülgün: "We built it, Erol."','Erol Bey: "Size söylemiştim! Bu şirketi ben kurdum." Gülgün Hanım: "Biz kurduk Erol."'),'Hooray');}
  if(!gameOn){if(fairT>0){if(!ordBusy())fairT-=dt;if(fairT<=0){fairT=0;S.nextFair=150+Math.random()*90;}}else if(has('fair')){S.nextFair-=dt;if(S.nextFair<=0){fairT=25;sfx('badge');toast('The trade fair is open! Join below the factory.');}}}
  if(!gameOn&&has('mor')&&S.mor>50)S.mor=Math.max(50,S.mor-dt/45*hrMor());
  fairUI();achAcc+=dt;if(achAcc>.9){if(tod()!==$('scene').dataset.tod)drawScene();if(tab==='d'&&ordBusy()){pvAcc=(pvAcc||0)+1;if(pvAcc%2===0)renderList();}checkStory();morUI();updateTasks();unlocks(true);navUI();nxtUI();mapUI();abroadUI();rumUI();}if(achAcc>1){achAcc=0;checkAch();}
  updateUI();saveAcc+=dt;if(saveAcc>5){saveAcc=0;save();}}

let noSave=false;function save(){if(noSave)return;S.last=Date.now();store.set('pompaFab',JSON.stringify(S));if(typeof idbSave==='function')idbSave();}
let RET=null;
const RETQ=["While you were away I supervised the assembly. Well, I slept, but the assembly finished.","I kept your seat warm. And your coffee. I drank the coffee.","Nothing happened while you were away. Except everything. Look!","Welcome back! I told everyone you were in a very important meeting."];
function retAdd(x){if(!RET)RET={b0:S.money,lines:[],sec:0};RET.lines.push(x);}
function catchUp(){const sec=Math.min((S.emp[6]?24:8)*3600,(Date.now()-S.last)/1000);if(sec<10){S.last=Date.now();return;}
  if(!RET)RET={b0:S.money,lines:[],sec:0};RET.sec=sec;let rem=sec;
  if(S.lawT>0)S.lawT=Math.max(0,S.lawT-sec);if(S.rumor&&sec>300&&!S.offers.some(o=>o.kind==='hotel')&&!(S.order&&S.order.kind==='hotel')){const t=mkTender(false,false,S.rumor);S.rumor=null;S.offers.unshift(t);retAdd(LL('The tender Mr. Erol heard about is on the board: ','Erol Bey\'in duyduğu ihale panoda: ')+cityN(t.city));}if(S.trap)resolveTrap(true);if(sec>600&&S.emp[0]&&!S.cup&&Math.random()<.35){S.cup=1;S.cupT=180;}const r=rate(),o=S.order;
  const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60);RET.lines.unshift('Away for '+(h?h+' h ':'')+m+' min');
  if(o){const need=Math.max(0,o.need-o.done),pt=r>0?need/r:Infinity;
    if(o.kind==='hotel'){
      if(o.stage==='test'){const k=Math.min(rem,o.test);o.test-=k;o.t-=k;if(o.test<=0)retAdd('Acceptance test finished.');}
      else{const wt=Math.max(0,o.wait||0),wk=Math.min(rem,pt);o.done+=r*wk;o.wait=Math.max(0,wt-rem);o.t-=Math.min(rem,Math.max(pt,wt));rem-=wk;
        retAdd(o.done>=o.need?'Main pump and jockey assembled':o.c+': assembly '+Math.floor(o.done/o.need*100)+'%');
        if(o.strat==='B')retAdd(!isH(o)?LL(cap(TTX(o.tt).extW)+(o.wait<=0?' arrived':' arrive in '+secs(o.wait)),cap(TTX(o.tt).extW)+(o.wait<=0?' geldi':' '+Math.round(o.wait)+' sn içinde gelir')):o.wait<=0?'Diesel engine arrived':'Diesel engine arrives in '+secs(o.wait));
        if(o.done>=o.need&&o.wait<=0)retAdd(S.emp[1]?'Selin is waiting to run the test.':'The test bench is ready. Start the test.');}}
    else{const wk=Math.min(rem,pt);o.done+=r*wk;o.t-=wk;rem-=wk;retAdd(o.done>=o.need?o.c+': assembly finished':o.c+': assembly '+Math.floor(o.done/o.need*100)+'%');}}
  if(has('ipo')){const dv=divRate()*sec;if(dv>0){gain(dv);retAdd(LL('Stock dividends: +','Hisse temettüleri: +')+fmtM(dv));}}
  {const hv=hqRate()*Math.min(sec,12*3600);if(hv>0){gain(hv);S.hqEarn=(S.hqEarn||0)+hv;retAdd(LL('Branches while away: +','Şubelerden yokluğunda: +')+fmtM(hv));}}
  const earn=Math.max(0,baseRate()*price()*divMul()-expenses())*rem*offRate();if(S.mor>50)S.mor=Math.max(50,S.mor-sec/90*hrMor());S.last=Date.now();lastT=performance.now();
  if(earn>=1){const p0=stTot();stEarn(earn);S.pumps+=baseRate()*rem*offRate();retAdd('Sales while away: +'+fmtM(earn));if(stTot()-p0>=1)retAdd(LL('Waiting at the stations: ','İstasyonlarda seni bekleyen: ')+fmtM(stTot()));if(!S.emp[3])retAdd('(Hire Accountant Gülten to double offline sales.)');}}
function showReturn(){if(!RET||!RET.lines.length){RET=null;return;}const esc=x=>x.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  const L=RET.lines.slice();L.push('Balance: '+fmtM(RET.b0)+' → '+fmtM(S.money));if(RET.sec)L.push('Mr. Erol: "'+RETQ[Math.random()*RETQ.length|0]+'"');
  modal(RET.sec?'Welcome back!':'Daily bonus','',RET.sec?'Back to the factory':'Collect','<div class="rl">'+L.map(x=>'<div>'+esc(x)+'</div>').join('')+'</div>');RET=null;}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&bchoice)closeB();if(document.hidden)save();else{catchUp();daily();showReturn();updateUI();}});
window.addEventListener('pagehide',save);

let resetArm=false;
$('reset').addEventListener('click',()=>{if(!resetArm){resetArm=true;$('reset').textContent='Are you sure? All progress will be lost. Tap again.';setTimeout(()=>{resetArm=false;$('reset').textContent='Reset game';},4000);return;}
  store.del('pompaFab');S=fresh();S.money=500;S.dy={d:dstr(new Date()),s:1};optsUI();fillBoard();bSig='';questsCheck();applyUnl();renderTasks();morUI();drawnStage=-1;lastStage=0;resetArm=false;$('reset').textContent='Reset game';drawScene();renderList();updateUI();});

drawScene();
const isNew=S.life===0;
catchUp();
if(isNew)modal('Welcome to Pumpz Inc.!','Mr. Erol: "I\'m the general manager, and you are... the person who runs the factory. Tap the factory, build pumps, open departments. I\'ll handle morale!"','Let\'s go');
daily();showReturn();unlocks(false);applyUnl();if(!S.offers)S.offers=[];fillBoard();S.boardT=20;if(S.refundNote){S.refundNote=0;modal('Orders updated','Orders were updated: your open order was cancelled and its materials refunded.','OK');}renderTasks();optsUI();morUI();renderList();updateUI();
setInterval(tick,100);
}
