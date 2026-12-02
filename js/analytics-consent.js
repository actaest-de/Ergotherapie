(function () {
'use strict';
var id='G-TLMS2R1JRC', key='actaest_analytics_consent_v1', loaded=false;
window['ga-disable-'+id]=true;
function get(){try{return localStorage.getItem(key);}catch(e){return null;}}
function save(v){try{localStorage.setItem(key,v);}catch(e){}}
function start(){if(loaded)return;loaded=true;window['ga-disable-'+id]=false;
window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments);};
gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
gtag('js',new Date());
gtag('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false});
gtag('event','page_view',{page_location:location.origin+location.pathname,page_referrer:'',page_title:document.title});
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.appendChild(s);}
function stop(){window['ga-disable-'+id]=true;if(window.gtag)gtag('consent','update',{analytics_storage:'denied'});document.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();if(/^_ga($|_)/.test(n)){['',location.hostname,'.ergotherapieinkoeln.de'].forEach(function(d){document.cookie=n+'=; Max-Age=0; path=/'+(d?'; domain='+d:'');});}});}
var panel=document.createElement('section');panel.setAttribute('aria-label','Datenschutzeinstellungen');panel.style.cssText='position:fixed;bottom:0;left:0;right:0;z-index:99999;background:#fff;color:#222;padding:16px;box-shadow:0 -2px 12px #0003;font:16px/1.5 system-ui;';panel.hidden=true;
var p=document.createElement('p');p.textContent='Wir möchten mit Ihrer Einwilligung Google Analytics zur Reichweitenmessung verwenden. Die Nutzung der Website ist auch ohne Einwilligung möglich. ';var a=document.createElement('a');a.href='datenschutz.html';a.textContent='Datenschutz';p.appendChild(a);panel.appendChild(p);
function button(label,fn){var b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText='background:#fff;color:#222;border:1px solid #444;border-radius:4px;padding:10px 16px;margin:4px;font:inherit;cursor:pointer';b.addEventListener('click',fn);return b;}
panel.appendChild(button('Ablehnen',function(){save('no');stop();panel.hidden=true;if(loaded)location.reload();}));
panel.appendChild(button('Akzeptieren',function(){save('yes');panel.hidden=true;start();}));
document.body.appendChild(panel);
var settings=button('Datenschutzeinstellungen',function(){panel.hidden=false;panel.querySelector('button').focus();});var footer=document.querySelector('footer');(footer||document.body).appendChild(settings);
if(get()==='yes')start();else if(get()!=='no')panel.hidden=false;
})();