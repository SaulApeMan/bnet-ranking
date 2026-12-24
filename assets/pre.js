// starts the download of the rows this page will show while the small files are still loading (no data in here)
(function(){var p=document.body.dataset.page,m=new URLSearchParams(location.search).get('mode'),k=p=='w3c'?'w3c':p=='records'?'m-1v1':p=='ranking'?'m-'+(/^([1-4]v[1-4](-arranged)?|FFA)$/.test(m||'')?m:'1v1'):'';
if(k){var l=document.createElement('link');l.rel='preload';l.as='script';l.href='data/'+k+'.js?v='+(document.body.getAttribute('data-v')||'');document.head.appendChild(l)}})();
