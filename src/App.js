import React, { useState, useEffect } from 'react';

const imageModules = import.meta.glob('./assets/images/*.{png,jpg,jpeg,svg,webp}', { eager: true });
const images = Object.values(imageModules).map(mod => mod.default);


const requiredModules = import.meta.glob('./assets/required/*.{png,jpg,jpeg,svg,webp}', { eager: true });
const images1 = Object.values(requiredModules).map(mod => mod.default);
export default function App() {
  const textlist = ["وولف بوكس منفضة هواء مضغوطة 50 من ميجا فلو، 110000 دورة في الدقيقة، 3 تروس قابلة للتعديل | كهربائي، منفاخ صغير، شحن سريع، الكمبيوتر، الكيبورد، المنزل، في الهواء الطلق، سيارة، وزن 0.20 كجم","شاحن حائط، واقي اندفاع، موسع منافذ كينليانف 5 مع 4 منافذ شحن USB، شريط طاقة ثلاثي الجوانب 1680J محول متعدد المقابس متباعد للمنزل والسفر والمكتب","فوربي لعبة قطيفة الكترونية صغيرة من دي جيه فوربليتس سمايلز ايه-لوت مع تأثيرات صوتية مضحكة قابلة للتمدد وموسيقى، تتحدث فوربيش، ابيض واصفر وزهري","سوني سماعات بلوتوث لاسلكية فوق الاذن مع ميكروفون، لون ازرق، WH-CH520 | تصميم مريح وخفيف الوزن، بطارية تصل إلى 50 ساعة مع شحن سريع، اتصال متعدد النقاط، مكالمات واضحة، تصميم دوار","جهاز عرض ذكي لتلفزيون روكو من اورزين مع واي فاي وبلوتوث، تلفزيون روكو مدمج، 1080P FHD، صوت دويبي، تركيز تلقائي وحجر كيستون، زووم، جهاز عرض صغير محمول للافلام للعب كرة القدم وكرة القدم","شاشة محمولة 15.6 انش FHD 1080P 60Hz USB C HDMI للالعاب IPS رفيعة للغاية مع غطاء ذكي ومكبرات صوت، خاصية التوصيل والتشغيل، شاشة خارجية للابتوب والكمبيوتر والجوال وماك (15.6 ان","امازون ايكو شو 5 (احدث موديل)، شاشة ذكية، مصممة لـ Alexa+، صوت جهوري مرتين وصوت أكثر وضوحا، لون فحمي","قلم ميتابين اير 8 لجهاز ابل ايباد 2018-2025، (عمر بطارية 20 ساعة)، شحن اسرع 10 دقائق، قلم ستايلس رفض راحة اليد لايباد a16/11/10/9/8/7/الجيل السادس، برو 12.9/11/13 انش M4"]
  const DivBoxShortCut = () => {
  return textlist.map((text,index) => {
    return (<div key={index} id = {`box-${index}`}>
    <img id = {`img-${index}`} src = {images[index]} alt=""/>
    <p id = {`text-${index}`}>{text}</p>
    <button id = {`button-${index}`}>اضافة عربة الى عربة التسوق</button>  
    </div>
    );
  });
    };
  

  return (
  <>
   <div id = "header-container1">
   <div id = "choose-location-text">
    <div id = "header-text-sort">
      <span id = "first-header"> التوصيل الى</span>
      <span id = "second-header"> الاردن</span>
    </div>
    <img id = "logo-img" src = {images1[images1.length-2]}/>
   </div>
    <img id = "location-img" src = {images1[images1.length-3]}/>
   
   </div>
   <div id = "header-container2"></div>
   <div id = "main-container">
        <DivBoxShortCut/>
   </div>
  </>
  );

} 
 
