document.addEventListener('DOMContentLoaded', () => {
    const app = document.getElementById('app');
    const overlay = document.getElementById('selection-overlay');
    let paperBrowser = document.getElementById('paper-browser');
    const mobileMenu = document.getElementById('mobile-menu');
    const originalHome = app.innerHTML;
    const names = {'model-papers':'Model Papers','study-notes':'Guess Papers and Important Question papers','important-questions':'Important Questions','exam-oriented-segments':'Exam-oriented Segments','results':'Results','exam-timetables':'Exam Timetables','study-planner':'Study Planner'};
    const curriculumCache = {records: null, promise: null, fresh: false};
    const curriculumState = {view: 'regulations', regulation: null, branch: null};
    const paperCache = {records: null, promise: null};
    const notificationState = {items: [], request: null};
    let notificationRefreshTimer = null;
    const branchNames = {CSE:'Computer Science and Engineering',CE:'Civil Engineering',MN:'Mining Engineering',ME:'Mechanical Engineering',EEE:'Electrical and Electronics Engineering'};
    const officialArchivePage='https://www.sbtet.telangana.gov.in/index.html#!/index/ViewSyllabus';
    const notificationSource='https://www.sbtet.telangana.gov.in/index.html#!/index/Notifications';
    const officialArchives={
        C24:{
            AA:{label:'AA — Architectural Assistantship',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/AA.zip'},AI:{label:'AI — Artificial Intelligence And Machine Learning',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/AI.zip'},AU:{label:'AU — Automobile Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/AU.zip'},BM:{label:'BM — Biomedical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/BM.zip'},CCB:{label:'CCB — Cloud Computing And Big Data',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/CCB.zip'},CCP:{label:'CCP — Commercial And Computer Practice',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/CCP.zip'},CE:{label:'CE — Civil Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/CE.zip'},CH:{label:'CH — Chemical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/CH.zip'},CPS:{label:'CPS — Cyber Physical Systems And Security',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/CPS.zip'},CS:{label:'CS — Computer Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/CS.zip'},EC:{label:'EC — Electronics & Communication Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/EC.zip'},EE:{label:'EE — Electrical And Electronics Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/EE.zip'},EI:{label:'EI — Electronics And Instrumentation Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/EI.zip'},ES:{label:'ES — Embedded Systems',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/ES.zip'},EV:{label:'EV — Electronics And Video Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/EV.zip'},HS:{label:'HS — Home Science',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/HS.zip'},LF:{label:'LF — Leather And Fashion Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/LF.zip'},LG:{label:'LG — Leather Goods & Footwear Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/LG.zip'},ME:{label:'ME — Mechanical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/ME.zip'},MN:{label:'MN — Mining Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/MN.zip'},MT:{label:'MT — Metallurgical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/MT.zip'},PK:{label:'PK — Packaging Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/PK.zip'},PT:{label:'PT — Printing Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/PT.zip'},TT:{label:'TT — Textile Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/TT.zip'}
        },
        C26:{
            AA:{label:'AA — Architectural Assistantship',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_AA.zip'},AIML:{label:'AIML — Artificial Intelligence And Machine Learning',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_AIML.zip'},AU:{label:'AU — Automobile Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_AU.zip'},BM:{label:'BM — Biomedical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_BM.zip'},CCB:{label:'CCB — Cloud Computing And Big Data',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_CCB.zip'},CE:{label:'CE — Civil Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_CE.zip'},CH:{label:'CH — Chemical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_CH.zip'},CPS:{label:'CPS — Cyber Physical Systems And Security',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_CPS.zip'},CSE:{label:'CSE — Computer Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_CSE.zip'},ECE:{label:'ECE — Electronics & Communication Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_ECE.zip'},EE:{label:'EE — Electrical And Electronics Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_EE.zip'},EI:{label:'EI — Electronics And Instrumentation Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_EI.zip'},ES:{label:'ES — Embedded Systems',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_ES.zip'},HS:{label:'HS — Home Science',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_HS.zip'},LF:{label:'LF — Leather And Fashion Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_LF.zip'},LG:{label:'LG — Leather Goods & Footwear Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_LG.zip'},ME:{label:'ME — Mechanical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_ME.zip'},MN:{label:'MN — Mining Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_MN.zip'},MT:{label:'MT — Metallurgical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_MT.zip'},PK:{label:'PK — Packaging Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_PK.zip'},TF:{label:'TF — Diploma in Textile and Fashion Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_TF.zip'},AME:{label:'AME — Diploma in Aircraft Maintenance Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_AME.zip'},AMT:{label:'AMT — Diploma in Advanced Manufacturing Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_AMT.zip'},AR:{label:'AR — Diploma in Automation and Robotics',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_AR.zip'},BT:{label:'BT — Diploma in Bio-Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_BT.zip'},CBM:{label:'CBM — Diploma in Computer Applications and Business Management',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_CBM.zip'},CBS:{label:'CBS — Diploma in Civil Engineering (Building Services Engineering)',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_CBS.zip'},CRV:{label:'CRV — Diploma in Civil Engineering, Real Estate and Valuation',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_CRV.zip'},CTM:{label:'CTM — Diploma in Construction Technology and Management',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_CTM.zip'},EEV:{label:'EEV — Diploma in Electrical Engineering and Electric Vehicle Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_EEV.zip'},ID:{label:'ID — Diploma in Interior Design',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_ID.zip'},LD:{label:'LD — Diploma in Landscape Design',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_LD.zip'},MEE:{label:'MEE — Diploma in Multimedia and Electronics Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_MEE.zip'},PDA:{label:'PDA — Diploma in Printing and Data Analytics',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_PDA.zip'},SCT:{label:'SCT — Diploma in Semiconductor Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_SCT.zip'}
        }
    };
    Object.assign(officialArchives,{
        ER2020:{PH:{label:'PH — Pharmacy',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/ER2020/ER-2020.zip'}},
        C21:{
            AA:{label:'AA — Architectural Assistantship',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_AA.zip'},AI:{label:'AI — Artificial Intelligence And Machine Learning',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_AI.zip'},AU:{label:'AU — Automobile Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_AU.zip'},BM:{label:'BM — Biomedical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_BM.zip'},CCB:{label:'CCB — Cloud Computing And Big Data',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_CCB.zip'},CCP:{label:'CCP — Commercial And Computer Practice',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_CCP.zip'},CE:{label:'CE — Civil Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_CE.zip'},CH:{label:'CH — Chemical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_CH.zip'},CPS:{label:'CPS — Cyber Physical Systems And Security',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_CPS.zip'},CS:{label:'CS — Computer Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_CS.zip'},EC:{label:'EC — Electronics & Communication Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_EC.zip'},EE:{label:'EE — Electrical And Electronics Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_EE.zip'},EI:{label:'EI — Electronics And Instrumentation Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_EI.zip'},ES:{label:'ES — Embedded Systems',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_ES.zip'},EV:{label:'EV — Electronics And Video Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_EV.zip'},HS:{label:'HS — Home Science',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_HS.zip'},LF:{label:'LF — Leather And Fashion Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_LF.zip'},LG:{label:'LG — Leather Goods & Footwear Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_LG.zip'},ME:{label:'ME — Mechanical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_ME.zip'},MN:{label:'MN — Mining Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_MN.zip'},MT:{label:'MT — Metallurgical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_MT.zip'},PK:{label:'PK — Packaging Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_PK.zip'},PT:{label:'PT — Printing Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_PT.zip'},TT:{label:'TT — Textile Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_TT.zip'}
        },
        C18:{
            AA:{label:'AA — Architectural Assistantship',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DAA.zip'},A:{label:'A — Automobile Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DAE.zip'},CCP:{label:'CCP — Commercial And Computer Practice',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DCCP.zip'},C:{label:'C — Civil Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DCE.zip'},CH:{label:'CH — Chemical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DCH.zip'},CM:{label:'CM — Computer Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DCME.zip'},EC:{label:'EC — Electronics & Communication Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DECE.zip'},EE:{label:'EE — Electrical And Electronics Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DEEE.zip'},EI:{label:'EI — Electronics And Instrumentation Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DEIE.zip'},FW:{label:'FW — Footwear Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DFWT.zip'},GT:{label:'GT — Garment Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DGT.zip'},HMCT:{label:'HMCT — Hotel Management & Catering Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DHMCT.zip'},HS:{label:'HS — Home Science',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DHS.zip'},LT:{label:'LT — Leather Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DLT.zip'},M:{label:'M — Mechanical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DME.zip'},MET:{label:'MET — Metallurgical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DMET.zip'},MNG:{label:'MNG — Mining Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DMNG.zip'},PKG:{label:'PKG — Packaging Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DPKG.zip'},PT:{label:'PT — Printing Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DPT.zip'},TT:{label:'TT — Textile Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DTT.zip'}
        }
    });
    document.getElementById('year').textContent = new Date().getFullYear();
    function showSelection(){
        app.innerHTML='<section class="paper-page"><div class="paper-page-shell"><a class="back-link paper-home-back" href="#resources"><i class="fa-solid fa-arrow-left"></i> Back to home</a><div class="eyebrow"><span></span> Previous year papers</div><h1>Find a paper.</h1><p class="paper-page-intro">Choose a branch to explore the organized paper collection.</p><div id="paper-browser" class="paper-browser"></div></div></section>';
        paperBrowser=document.getElementById('paper-browser');
        renderPaperLoading();
        getPaperRecords().then(records=>renderPaperBranches(records)).catch(error=>renderPaperError(error));
        window.scrollTo({top:0,behavior:'smooth'});
    }
    function paperPush(view, details={}){history.pushState({paperView:view,...details},'',`#previous-year-papers`);renderPaperView({paperView:view,...details});}
    function renderPaperView(state){
        if(state.paperView==='branch') getPaperRecords().then(records=>renderBranchPapers(records,state.branch)).catch(error=>renderPaperError(error));
        else getPaperRecords().then(records=>renderPaperBranches(records)).catch(error=>renderPaperError(error));
    }
    function paperGoBack(){if(history.state?.paperView) history.back();else navigate('resources');}
    function closeSelection(){overlay.classList.remove('open');overlay.setAttribute('aria-hidden','true')}
    function navigate(route){const nextHash=`#${route}`;if(window.location.hash===nextHash){renderRoute()}else{window.location.hash=route}}
    function renderAttendance(){
        app.innerHTML=`<section class="attendance-page"><div class="attendance-shell"><a class="back-link" href="#resources"><i class="fa-solid fa-arrow-left"></i> Back to resources</a><div class="attendance-heading"><div><div class="eyebrow"><span></span> Attendance portal</div><h1>Stay on top of<br><em>your attendance.</em></h1><p>Enter your student PIN to view your attendance summary and day-by-day record.</p></div><div class="attendance-heading-icon"><i class="fa-solid fa-calendar-check"></i></div></div><div class="attendance-layout"><form class="attendance-form" id="attendance-form"><div class="attendance-form-kicker"><i class="fa-solid fa-lock"></i> Secure student lookup</div><label for="attendance-pin">Student PIN</label><input type="text" id="attendance-pin" placeholder="Enter your student PIN" autocomplete="off"><div class="attendance-actions"><button class="attendance-save" id="attendance-save" type="button">Save PIN</button><button class="attendance-submit" id="attendance-submit" type="submit">Get attendance <i class="fa-solid fa-arrow-right"></i></button></div><button class="attendance-clear" id="attendance-clear" type="button">Clear saved PIN</button><div class="attendance-status" id="attendance-status" role="status"></div></form><div class="attendance-tip"><i class="fa-solid fa-lightbulb"></i><div><strong>Quick tip</strong><p>Your PIN is saved only in this browser, so you can check in again faster next time.</p></div></div></div><div id="attendance-dashboard" class="attendance-dashboard"></div></div></section>`;
        const pinInput=document.getElementById('attendance-pin');
        const savedPin=localStorage.getItem('sbtet_pin');
        if(savedPin)pinInput.value=savedPin;
        const status=document.getElementById('attendance-status');
        const dashboard=document.getElementById('attendance-dashboard');
        const showStatus=(message,error=false,canRetry=false)=>{status.textContent='';status.className=`attendance-status visible${error?' is-error':''}`;const messageNode=document.createElement('span');messageNode.textContent=message;status.append(messageNode);if(canRetry){const retry=document.createElement('button');retry.type='button';retry.className='attendance-retry';retry.textContent='Retry';retry.addEventListener('click',()=>document.getElementById('attendance-form').requestSubmit());status.append(retry)}};
        document.getElementById('attendance-save').addEventListener('click',()=>{const pin=pinInput.value.trim();if(!pin){showStatus('Please enter your PIN.',true);return}localStorage.setItem('sbtet_pin',pin);showStatus('PIN saved successfully.')});
        document.getElementById('attendance-clear').addEventListener('click',()=>{localStorage.removeItem('sbtet_pin');pinInput.value='';dashboard.innerHTML='';showStatus('Saved PIN cleared.')});
        document.getElementById('attendance-form').addEventListener('submit',async event=>{
            event.preventDefault();const pin=pinInput.value.trim();if(!pin){showStatus('Please enter your PIN.',true);return}localStorage.setItem('sbtet_pin',pin);
            const button=document.getElementById('attendance-submit');button.disabled=true;button.innerHTML='<i class="fa-solid fa-spinner fa-spin"></i> Loading';dashboard.innerHTML='';showStatus('Fetching attendance data…');
            try{const proxyUrl='https://sbtet-proxy.vakkenakunta.workers.dev/';const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),20000);let response;try{response=await fetch(proxyUrl,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({pin}),cache:'no-store',credentials:'omit',signal:controller.signal})}finally{clearTimeout(timeout)}const text=await response.text();let data=null;try{data=JSON.parse(text);if(typeof data==='string')data=JSON.parse(data)}catch{}if(!response.ok){const upstreamStatus=data?.upstreamStatus?` (official service: ${data.upstreamStatus})`:'';const requestId=data?.requestId?` Reference: ${data.requestId}.`:'';throw new Error(`${data?.error||`Attendance request failed with HTTP ${response.status}`}${upstreamStatus}.${requestId}`)}if(!data?.Table?.length)throw new Error('No record found for this PIN.');renderAttendanceDashboard(dashboard,data);showStatus('Attendance loaded successfully.')}catch(error){console.error('[Attendance]',error);const networkFailure=error instanceof TypeError||error?.name==='AbortError'||!navigator.onLine;const errorText=error instanceof Error?error.message:'';const officialTimeout=errorText.includes('official service: 522')||errorText.includes('official service: 524');const knownFailure=error instanceof Error&&(errorText.startsWith('SBTET ')||errorText.startsWith('Attendance ')||errorText.startsWith('Attendance request')||errorText.startsWith('No record'));showStatus(networkFailure?'Could not reach the attendance service. Check your internet connection and try again.':officialTimeout?'The official SBTET attendance service timed out. Please retry in a moment.':knownFailure?errorText:'Attendance is temporarily unavailable. Please try again.',true,true);if(networkFailure){const hint=document.createElement('small');hint.className='attendance-dns-hint';hint.textContent='If you use Automatic or Private DNS, temporarily turn it off, then retry. You can also switch networks if needed.';status.append(hint)}}finally{button.disabled=false;button.innerHTML='Get attendance <i class="fa-solid fa-arrow-right"></i>'}
        });
        window.scrollTo({top:0,behavior:'smooth'});
    }
    function attendanceMonthIndex(value){return ['january','february','march','april','may','june','july','august','september','october','november','december'].indexOf(normalizeValue(value).split(' ')[0])}
    function attendanceCalendarDate(record,month,year,index){
        const raw=String(record.Date||'').trim();
        let match=raw.match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})$/);
        if(match)return new Date(Number(match[3]),Number(match[2])-1,Number(match[1]));
        match=raw.match(/^(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})$/);
        if(match)return new Date(Number(match[1]),Number(match[2])-1,Number(match[3]));
        const day=Number(record.Day);
        return Number.isInteger(day)&&day>0?new Date(year,month,day):null;
    }
    function renderAttendanceDashboard(container,data){
        const summary=data.Table[0]||{};const dailyRecords=data.Table1||[];const months={};dailyRecords.forEach(record=>{const month=record.AttendanceMonth||'Other';(months[month]??=[]).push(record)});
        const safe=value=>escapeHtml(value??'—');
        const monthMarkup=Object.entries(months).map(([month,records])=>{const year=Number(records[0]?.yr)||new Date().getFullYear();const monthIndex=attendanceMonthIndex(month);const firstDay=monthIndex>-1?new Date(year,monthIndex,1).getDay():0;const recordByDay=new Map();records.forEach((record,index)=>{const date=attendanceCalendarDate(record,monthIndex,year,index);const day=date?.getDate()||Number(record.Day)||index+1;if(!recordByDay.has(day))recordByDay.set(day,record)});const lastDay=Math.max(28,...recordByDay.keys());const cellCount=Math.ceil((firstDay+lastDay)/7)*7;const cells=Array.from({length:cellCount},(_,index)=>{const dayNumber=index-firstDay+1;const record=recordByDay.get(dayNumber);if(!record)return '<div class="attendance-day attendance-day-empty" aria-hidden="true"></div>';const state=String(record.Status||'-').toUpperCase();const cls=['P','A','W','H','E'].includes(state)?state:'dash';return `<div class="attendance-day status-${cls}" title="${safe(record.Date)}: ${safe(record.Status)}"><span>${safe(record.Day||dayNumber)}</span><small>${safe(record.Status||'-')}</small></div>`}).join('');return `<section class="attendance-month"><div class="attendance-month-head"><span>${safe(month)} ${safe(records[0]?.yr||'')}</span><span>${records.length} days</span></div><div class="attendance-calendar-grid"><span class="attendance-weekday">Sun</span><span class="attendance-weekday">Mon</span><span class="attendance-weekday">Tue</span><span class="attendance-weekday">Wed</span><span class="attendance-weekday">Thu</span><span class="attendance-weekday">Fri</span><span class="attendance-weekday">Sat</span>${cells}</div></section>`}).join('');
        container.innerHTML=`<article class="attendance-student-card"><div class="attendance-student-top"><div><span class="attendance-card-kicker"><i class="fa-solid fa-user-graduate"></i> Student record</span><h2>${safe(summary.Name||'Student')}</h2><p>PIN ${safe(summary.Pin)} <span>•</span> College ${safe(summary.CollegeCode)}</p></div><div class="attendance-percentage"><strong>${safe(summary.Percentage)}%</strong><span>Current</span></div></div><div class="attendance-tags"><span>Scheme ${safe(summary.Scheme)}</span><span>Semester ${safe(summary.Semester)}</span><span>Branch ${safe(summary.BranchCode)}</span></div><div class="attendance-stats"><div><strong>${safe(summary.NumberOfDaysPresent)}</strong><span>Present days</span></div><div><strong>${safe(summary.WorkingDays)}</strong><span>Working days</span></div><div><strong>${safe(summary.ExamsNDP||summary.NumberOfDaysPresent)}</strong><span>Exam NDP</span></div><div><strong>${safe(summary.TotalPercentage)}%</strong><span>Total / exam</span></div></div></article><div class="attendance-record-heading"><div><div class="eyebrow"><span></span> Daily record</div><h2>Attendance calendar</h2></div><div class="attendance-legend"><span><i class="status-dot status-P"></i> Present</span><span><i class="status-dot status-A"></i> Absent</span><span><i class="status-dot status-W"></i> Sunday</span><span><i class="status-dot status-H"></i> Holiday</span><span><i class="status-dot status-E"></i> Error</span></div></div><div class="attendance-months">${monthMarkup||'<div class="attendance-empty">No daily records were returned.</div>'}</div>`;
    }
    function notificationItems(value){
        const rows=Array.isArray(value)?value:(Array.isArray(value?.items)?value.items:[]);
        const seen=new Set();
        return rows.map(row=>{const title=String(row.title??row.Title??'').trim();const date=String(row.date??row.NotificationDate??'').trim();const url=String(row.url??row.Url??'').trim();const id=String(row.id??row.ID??'').trim();return {id,title,date,url,type:String(row.type??row.CircularType??'').trim(),timestamp:String(row.timestamp??row.timeStamp??date).trim()}}).filter(item=>{if(!item.title||!item.date||!/^https:\/\/(?:www\.)?sbtet\.telangana\.gov\.in\//i.test(item.url))return false;const key=item.id||`${item.title.toLowerCase()}|${item.url}`;if(seen.has(key))return false;seen.add(key);return true}).sort((a,b)=>new Date(b.timestamp||b.date)-new Date(a.timestamp||a.date));
    }
    function notificationDate(value){const date=new Date(value);return Number.isNaN(date.getTime())?value:date.toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})}
    function renderNotificationItems(items){return items.map(item=>`<article class="notification-item"><div class="notification-item-icon"><i class="fa-regular fa-file-lines"></i></div><div class="notification-item-main"><div class="notification-item-meta"><span>${escapeHtml(notificationDate(item.date))}</span>${item.type?`<span>${escapeHtml(item.type)}</span>`:''}</div><h3>${escapeHtml(item.title)}</h3></div><a class="document-action" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">Open notice <i class="fa-solid fa-arrow-up-right-from-square"></i></a></article>`).join('')}
    function notificationMessage(message,error=false){const node=document.getElementById('notifications-status');if(node){node.className=`notifications-status${error?' is-error':''}`;node.textContent=message}}
    function renderNotifications(items=notificationState.items){const list=document.getElementById('notifications-list');if(list)list.innerHTML=items.length?renderNotificationItems(items):'<div class="empty-state notifications-empty"><i class="fa-regular fa-bell-slash"></i><h2>No notifications available</h2><p>The official SBTET feed did not return any circulars.</p></div>'}
    function renderHomeNotifications(items=notificationState.items){const list=document.getElementById('home-notifications-list');const status=document.getElementById('home-notifications-status');if(!list)return;if(!items.length){list.innerHTML='<div class="home-notifications-empty"><i class="fa-regular fa-bell-slash"></i><span>No official notifications are available right now.</span></div>';return}list.innerHTML=items.slice(0,5).map(item=>`<a class="home-notification-item" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer"><span class="home-notification-date">${escapeHtml(notificationDate(item.date))}</span><strong>${escapeHtml(item.title)}</strong><i class="fa-solid fa-arrow-up-right-from-square"></i></a>`).join('');if(status&&!status.classList.contains('is-error'))status.textContent=`Showing ${Math.min(items.length,5)} latest official updates.`}
    function loadStoredNotifications(){try{const stored=notificationItems(JSON.parse(localStorage.getItem('paperdesk-notifications')||'[]'));if(stored.length)notificationState.items=stored}catch(error){console.warn('[Notifications] Stored data could not be read',error)}}
    function fetchNotifications(){
        if(notificationState.request)return notificationState.request;
        const list=document.getElementById('notifications-list');if(list&&!notificationState.items.length)list.innerHTML='<div class="loading-state"><i class="fa-solid fa-spinner fa-spin"></i><p>Loading official notifications…</p></div>';
        notificationMessage('Refreshing the official SBTET feed…');
        notificationState.request=fetch('./data/notifications.json',{cache:'no-store'}).then(response=>{if(!response.ok)throw new Error(`Feed unavailable (HTTP ${response.status}).`);return response.json()}).then(payload=>{const items=notificationItems(payload);if(!items.length)throw new Error('The official feed returned no valid circulars.');notificationState.items=items;localStorage.setItem('paperdesk-notifications',JSON.stringify(items));renderNotifications(items);renderHomeNotifications(items);notificationMessage(`Updated ${new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}.`);return items}).catch(error=>{console.error('[Notifications] Refresh failed',error);renderNotifications(notificationState.items);renderHomeNotifications(notificationState.items);notificationMessage(notificationState.items.length?'Refresh failed — showing the last valid notifications.':error.message,true);const homeStatus=document.getElementById('home-notifications-status');if(homeStatus){homeStatus.className='home-notifications-status is-error';homeStatus.textContent=notificationState.items.length?'Refresh failed — showing the last valid updates.':error.message}return notificationState.items}).finally(()=>{notificationState.request=null});
        return notificationState.request;
    }
    function renderNotificationsPage(){
        if(notificationRefreshTimer)clearInterval(notificationRefreshTimer);
        app.innerHTML=`<section class="notifications-page"><div class="notifications-shell"><a class="back-link" href="#resources"><i class="fa-solid fa-arrow-left"></i> Back to resources</a><div class="notifications-heading"><div><div class="eyebrow"><span></span> Official SBTET feed</div><h1>Latest <em>notifications.</em></h1><p>Genuine circulars and notices published by the State Board of Technical Education and Training, Telangana.</p></div><button class="notifications-refresh" id="notifications-refresh" type="button"><i class="fa-solid fa-rotate"></i> Refresh</button></div><div id="notifications-status" class="notifications-status" role="status"></div><div id="notifications-list" class="notifications-list"></div><div class="notifications-source"><i class="fa-solid fa-building-columns"></i><span>Source: official SBTET notifications and circulars</span><a href="${notificationSource}" target="_blank" rel="noopener noreferrer">Open source <i class="fa-solid fa-arrow-up-right-from-square"></i></a></div></div></section>`;
        loadStoredNotifications();renderNotifications();fetchNotifications();document.getElementById('notifications-refresh').addEventListener('click',fetchNotifications);notificationRefreshTimer=setInterval(fetchNotifications,15*60*1000);window.scrollTo({top:0,behavior:'smooth'});
    }
    function hydrateHomeNotifications(){loadStoredNotifications();renderHomeNotifications();fetchNotifications();if(notificationRefreshTimer)clearInterval(notificationRefreshTimer);notificationRefreshTimer=setInterval(fetchNotifications,15*60*1000)}
    function renderRoute(){
        if(notificationRefreshTimer){clearInterval(notificationRefreshTimer);notificationRefreshTimer=null}
        const route=window.location.hash.slice(1);
        if(route==='previous-year-papers'){app.innerHTML=originalHome;bindCards();showSelection();return}
        if(route==='curriculum'){renderCurriculum();return}
        if(route==='attendance'){renderAttendance();return}
        if(route==='notifications'){renderNotificationsPage();return}
        if(names[route]){app.innerHTML=`<section class="coming-soon"><div class="soon-icon"><i class="fa-solid fa-hourglass-half"></i></div><div class="eyebrow" style="justify-content:center;margin-top:28px"><span></span> ${names[route]}</div><h1>Coming soon!</h1><p>We’re preparing this resource for your study desk.</p><a class="back-link" href="#resources"><i class="fa-solid fa-arrow-left"></i> Back to resources</a></section>`;window.scrollTo({top:0,behavior:'smooth'});return}
        app.innerHTML=originalHome;bindCards();hydrateHomeNotifications();
        if(route==='resources') setTimeout(()=>document.getElementById('resources')?.scrollIntoView({behavior:'smooth'}),0);
    }
    function curriculumConfig(){
        const config=window.SUPABASE_CONFIG||{};
        return {url:String(config.url||'').trim(),key:String(config.key||'').trim()};
    }
    function curriculumError(message, retry=true){
        return `<section class="curriculum-page"><div class="curriculum-shell"><a class="back-link" href="#resources"><i class="fa-solid fa-arrow-left"></i> Back to resources</a><div class="state-card error-state"><div class="soon-icon"><i class="fa-solid fa-triangle-exclamation"></i></div><h1>Curriculum unavailable</h1><p>${message}</p>${retry?'<button class="form-button" id="curriculum-retry" type="button">Try again <i class="fa-solid fa-rotate-right"></i></button>':''}</div></div></section>`;
    }
    function escapeHtml(value){return String(value??'').replace(/[&<>'"]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));}
    function normalizeValue(value){return String(value??'').replace(/\s+/g,' ').trim().toLowerCase();}
    function getPaperRecords(){
        if(paperCache.records)return Promise.resolve(paperCache.records);
        if(paperCache.promise)return paperCache.promise;
        paperCache.promise=fetch('./grouped_papers.json',{cache:'no-store'}).then(response=>{
            if(!response.ok)throw new Error(`Paper data could not be loaded (HTTP ${response.status}).`);
            return response.json();
        }).then(source=>{
            const records=[];
            const seen=new Set();
            function walk(value,topBranch='',groupKey=''){
                if(Array.isArray(value)){value.forEach(record=>{
                    if(!record||typeof record!=='object')return;
                    const url=String(record.url||'').trim();
                    if(!/^https?:\/\//i.test(url))return;
                    const item={...record,branch:String(record.branch||topBranch).trim(),semester:String(record.semester||groupKey).trim()||'Unknown',subject:String(record.subject||record.title||'Untitled subject').trim()};
                    const key=[url,normalizeValue(item.subject),normalizeValue(item.year),normalizeValue(item.paper_type)].join('|');
                    if(!seen.has(key)){seen.add(key);records.push(item)}
                });return}
                if(!value||typeof value!=='object')return;
                Object.entries(value).forEach(([key,nested])=>walk(nested,topBranch||key,groupKey||key));
            }
            walk(source);
            paperCache.records=records;
            return records;
        }).finally(()=>{paperCache.promise=null});
        return paperCache.promise;
    }
    function renderPaperLoading(){paperBrowser.innerHTML='<div class="loading-state paper-loading"><i class="fa-solid fa-spinner fa-spin"></i><p>Loading paper collection…</p></div>';}
    function renderPaperError(error){paperBrowser.innerHTML=`<div class="empty-state paper-empty"><i class="fa-solid fa-triangle-exclamation"></i><h3>Papers unavailable</h3><p>${escapeHtml(error.message||'Unable to load the paper collection.')}</p><button class="form-button" id="paper-retry" type="button">Try again <i class="fa-solid fa-rotate-right"></i></button></div>`;document.getElementById('paper-retry')?.addEventListener('click',showSelection);}
    function paperOptions(records,field){return [...new Set(records.map(record=>String(record[field]||'').trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));}
    function paperOptionLabel(value,field){if(normalizeValue(value)==='unknown')return field==='semester'?'Semester not specified':'Not specified';if(normalizeValue(value)==='unsorted')return 'Other / unsorted';return value;}
    function paperBack(label,action){return `<button class="step-back paper-back" id="paper-back" type="button"><i class="fa-solid fa-arrow-left"></i> ${escapeHtml(label)}</button>`;}
    function paperSearch(placeholder){return `<label class="paper-search"><i class="fa-solid fa-magnifying-glass"></i><span class="sr-only">Search</span><input id="paper-search-input" type="search" placeholder="${escapeHtml(placeholder)}" autocomplete="off"></label>`;}
    function paperChoiceGrid(values,attribute,description){const field=attribute==='semester'?'semester':'branch';return `<div class="paper-choice-grid">${values.map(value=>`<button class="paper-choice" type="button" data-paper-${attribute}="${escapeHtml(value)}"><span class="paper-choice-icon"><i class="fa-regular fa-folder-open"></i></span><strong>${escapeHtml(paperOptionLabel(value,field))}</strong><small>${escapeHtml(description(value))} <i class="fa-solid fa-arrow-right"></i></small></button>`).join('')}</div>`;}
    function renderPaperBranches(records){
        const branches=paperOptions(records,'branch');
        paperBrowser.innerHTML=`<div class="paper-step-head"><span class="step-number">01</span><div><h3>Choose a branch</h3><p>${branches.length} branch${branches.length===1?'':'es'} available</p></div></div>${branches.length?paperChoiceGrid(branches,'branch',value=>`${records.filter(record=>normalizeValue(record.branch)===normalizeValue(value)).length} papers`):'<div class="empty-state paper-empty"><i class="fa-regular fa-folder-open"></i><h3>No branches available</h3><p>There are no usable paper records in the data file.</p></div>'}`;
        paperBrowser.querySelectorAll('[data-paper-branch]').forEach(button=>button.addEventListener('click',()=>paperPush('branch',{branch:button.dataset.paperBranch})));
    }
    function renderBranchPapers(records,branch){
        const branchRecords=records.filter(record=>normalizeValue(record.branch)===normalizeValue(branch));
        const renderList=(items,emptyTitle='No matching papers',emptyText='Try a different search term.')=>items.length?items.map(renderPaperCard).join(''):`<div class="empty-state paper-empty"><i class="fa-regular fa-file-lines"></i><h3>${emptyTitle}</h3><p>${emptyText}</p></div>`;
        paperBrowser.innerHTML=`${paperBack('Branches')}<div class="paper-step-head"><span class="step-number">02</span><div><h3>All papers · ${escapeHtml(paperOptionLabel(branch,'branch'))}</h3><p>${branchRecords.length} paper${branchRecords.length===1?'':'s'} across all available semesters and subjects</p></div></div><div class="paper-toolbar">${paperSearch('Search papers, subjects, years') }<label class="sort-control">Sort <select id="paper-sort"><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></label></div><div id="paper-list" class="paper-list">${renderList(branchRecords,'No papers found','This branch does not have any usable paper URLs yet.')}</div>`;
        document.getElementById('paper-back').addEventListener('click',paperGoBack);
        const repaint=()=>{const term=normalizeValue(document.getElementById('paper-search-input').value);const direction=document.getElementById('paper-sort').value==='oldest'?1:-1;const visible=branchRecords.filter(p=>normalizeValue(`${p.title} ${p.subject} ${p.year} ${p.semester} ${p.paper_type}`).includes(term)).sort((a,b)=>direction*(paperYear(a)-paperYear(b))||String(a.url).localeCompare(String(b.url)));document.getElementById('paper-list').innerHTML=renderList(visible);};
        document.getElementById('paper-search-input')?.addEventListener('input',repaint);document.getElementById('paper-sort')?.addEventListener('change',repaint);
    }
    function renderPaperSemesters(records,branch){
        const branchRecords=records.filter(record=>normalizeValue(record.branch)===normalizeValue(branch));
        const semesters=paperOptions(branchRecords,'semester');
        paperBrowser.innerHTML=`${paperBack('Branches')}<div class="paper-step-head"><span class="step-number">02</span><div><h3>Choose a semester</h3><p>${escapeHtml(branch)} · ${branchRecords.length} papers</p></div></div>${semesters.length?paperChoiceGrid(semesters,'semester',value=>`${branchRecords.filter(record=>normalizeValue(record.semester)===normalizeValue(value)).length} papers`):'<div class="empty-state paper-empty"><i class="fa-regular fa-folder-open"></i><h3>No semesters available</h3><p>This branch has no semester information.</p></div>'}`;
        document.getElementById('paper-back').addEventListener('click',()=>renderPaperBranches(records));
        paperBrowser.querySelectorAll('[data-paper-semester]').forEach(button=>button.addEventListener('click',()=>renderPaperSubjects(records,branch,button.dataset.paperSemester)));
    }
    function renderPaperSubjects(records,branch,semester){
        const selected=records.filter(record=>normalizeValue(record.branch)===normalizeValue(branch)&&normalizeValue(record.semester)===normalizeValue(semester));
        const subjects=[...new Map(selected.map(record=>{const code=String(record.subject_code||'').trim();const key=normalizeValue(record.subject)+'|'+normalizeValue(code);return [key,{subject:record.subject,code,count:selected.filter(item=>normalizeValue(item.subject)===normalizeValue(record.subject)).length}]})).values()].sort((a,b)=>a.subject.localeCompare(b.subject));
        paperBrowser.innerHTML=`${paperBack('Semesters')}<div class="paper-step-head"><span class="step-number">03</span><div><h3>Choose a subject</h3><p>${escapeHtml(branch)} · Semester ${escapeHtml(semester)}</p></div></div>${paperSearch('Search subjects')}${subjects.length?`<div class="paper-choice-grid subject-choice-grid">${subjects.map(item=>`<button class="paper-choice subject-choice" type="button" data-paper-subject="${escapeHtml(item.subject)}"><span class="paper-choice-icon"><i class="fa-regular fa-file-lines"></i></span><strong>${escapeHtml(item.subject)}</strong><small>${item.code?`${escapeHtml(item.code)} · `:''}${item.count} paper${item.count===1?'':'s'} <i class="fa-solid fa-arrow-right"></i></small></button>`).join('')}</div>`:'<div class="empty-state paper-empty"><i class="fa-regular fa-folder-open"></i><h3>No subjects found</h3><p>There are no papers for this branch and semester.</p></div>'}`;
        document.getElementById('paper-back').addEventListener('click',()=>renderPaperSemesters(records,branch));
        const filterSubjects=()=>{const term=normalizeValue(document.getElementById('paper-search-input').value);paperBrowser.querySelectorAll('[data-paper-subject]').forEach(button=>button.hidden=term&&!normalizeValue(button.dataset.paperSubject).includes(term));};
        document.getElementById('paper-search-input')?.addEventListener('input',filterSubjects);
        paperBrowser.querySelectorAll('[data-paper-subject]').forEach(button=>button.addEventListener('click',()=>renderPaperList(selected,branch,semester,button.dataset.paperSubject)));
    }
    function paperYear(record){const match=String(record.year||'').match(/\b(19|20)\d{2}\b/);return match?Number(match[0]):0;}
    function renderPaperList(records,branch,semester,subject){
        const papers=records.filter(record=>normalizeValue(record.subject)===normalizeValue(subject)).sort((a,b)=>paperYear(b)-paperYear(a)||String(b.url).localeCompare(String(a.url)));
        const metadata=papers[0]||{};
        paperBrowser.innerHTML=`${paperBack('Subjects')}<div class="paper-step-head"><span class="step-number">04</span><div><h3>${escapeHtml(subject)}</h3><p>${escapeHtml(branch)} · Semester ${escapeHtml(semester)}${metadata.subject_code?` · ${escapeHtml(metadata.subject_code)}`:''}</p></div></div><div class="paper-toolbar">${paperSearch('Search papers')}<label class="sort-control">Sort <select id="paper-sort"><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></label></div><div id="paper-list" class="paper-list">${papers.length?papers.map(renderPaperCard).join(''):'<div class="empty-state paper-empty"><i class="fa-regular fa-file-lines"></i><h3>No papers found</h3><p>This subject does not have a usable paper URL yet.</p></div>'}</div>`;
        document.getElementById('paper-back').addEventListener('click',()=>renderPaperSubjects(records,branch,semester));
        const repaint=()=>{const term=normalizeValue(document.getElementById('paper-search-input').value);const direction=document.getElementById('paper-sort').value==='oldest'?1:-1;const visible=papers.filter(p=>normalizeValue(`${p.title} ${p.year} ${p.paper_type}`).includes(term)).sort((a,b)=>direction*(paperYear(a)-paperYear(b))||String(a.url).localeCompare(String(b.url)));document.getElementById('paper-list').innerHTML=visible.length?visible.map(renderPaperCard).join(''):'<div class="empty-state paper-empty"><i class="fa-regular fa-file-lines"></i><h3>No matching papers</h3><p>Try a different search term.</p></div>';};
        document.getElementById('paper-search-input')?.addEventListener('input',repaint);document.getElementById('paper-sort')?.addEventListener('change',repaint);
    }
    function renderPaperCard(record){const url=String(record.url||'').trim();const download=/\.(pdf|zip|docx?|pptx?|xlsx?)(?:[?#]|$)/i.test(url);return `<article class="paper-record"><div class="paper-record-icon"><i class="fa-regular fa-file-pdf"></i></div><div class="paper-record-main"><h4>${escapeHtml(record.subject||record.title||'Question paper')}</h4><div class="paper-meta">${record.subject_code?`<span>${escapeHtml(record.subject_code)}</span>`:''}${record.year?`<span>${escapeHtml(record.year)}</span>`:''}${record.semester&&normalizeValue(record.semester)!=='unknown'?`<span>Semester ${escapeHtml(record.semester)}</span>`:''}${record.paper_type?`<span>${escapeHtml(record.paper_type)}</span>`:''}${record.exam_date||record.date?`<span>${escapeHtml(record.exam_date||record.date)}</span>`:''}</div></div><div class="paper-actions"><a class="document-action" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">View / Open <i class="fa-solid fa-arrow-up-right-from-square"></i></a>${download?`<a class="download-action" href="${escapeHtml(url)}" download target="_blank" rel="noopener noreferrer" aria-label="Download ${escapeHtml(record.subject||'paper')}"><i class="fa-solid fa-download"></i></a>`:''}</div></article>`;}
    function loadStoredCurriculum(){
        if(curriculumCache.records)return curriculumCache.records;
        try{
            const stored=JSON.parse(localStorage.getItem('paperdesk-curriculum')||'null');
            if(Array.isArray(stored)){curriculumCache.records=stored;return stored;}
        }catch(error){console.warn('[Curriculum] Stored data could not be read',error);}
        return [];
    }
    function curriculumSignature(records){
        return (records||[]).map(r=>`${r.id??''}|${r.regulation??''}|${r.branch??''}|${r.title??''}|${r.file_url??''}`).join(';;');
    }
    function getCurriculumRecords(){
        if(curriculumCache.fresh&&curriculumCache.records)return Promise.resolve(curriculumCache.records);
        if(curriculumCache.promise)return curriculumCache.promise;
        const config=curriculumConfig();
        if(!config.url||!config.key)return Promise.reject(new Error('Supabase is not configured. Add the project URL and publishable key to supabase-config.js.'));
        if(!window.supabase?.createClient)return Promise.reject(new Error('The Supabase client could not be loaded. Check the network connection and reload.'));
        const client=curriculumCache.client||(curriculumCache.client=window.supabase.createClient(config.url,config.key));
        const queryPromise=client.from('curriculum').select('id,regulation,branch,title,file_url,created_at').order('created_at',{ascending:false});
        const timeoutPromise=new Promise((_,reject)=>setTimeout(()=>reject(new Error('Curriculum request timed out.')),10000));
        curriculumCache.promise=Promise.race([queryPromise,timeoutPromise]).then(({data,error,status})=>{
            if(error){console.error('[Curriculum] Supabase query failed', {status,code:error.code,message:error.message,details:error.details,hint:error.hint});throw new Error(error.code==='42501'||status===401||status===403?'Supabase denied access to curriculum records. Check the public SELECT policy for the anon role.':error.message||'The curriculum query failed.');}
            if(!data?.length)console.warn('[Curriculum] Supabase returned 0 visible rows. Check the project URL, table contents, and RLS policy for anon SELECT access.');
            curriculumCache.records=data||[];
            curriculumCache.fresh=true;
            try{localStorage.setItem('paperdesk-curriculum',JSON.stringify(curriculumCache.records));}catch{}
            return curriculumCache.records;
        }).finally(()=>{curriculumCache.promise=null});
        return curriculumCache.promise;
    }
    function renderCurrentCurriculumView(records){
        if(window.location.hash!=='#curriculum'||!document.getElementById('curriculum-content'))return;
        if(curriculumState.view==='documents'&&curriculumState.regulation&&curriculumState.branch){
            renderDocumentsForBranch(records,curriculumState.regulation,curriculumState.branch);
        }else if(curriculumState.view==='branches'&&curriculumState.regulation){
            renderBranches(records,curriculumState.regulation);
        }else{
            renderRegulations(records);
        }
    }
    function renderCurriculum(){
        app.innerHTML='<section class="curriculum-page"><div class="curriculum-shell"><a class="back-link" href="#resources"><i class="fa-solid fa-arrow-left"></i> Back to resources</a><div class="curriculum-heading"><div class="eyebrow"><span></span> Curriculum library</div><h1>Find your curriculum.</h1><p>Choose a regulation and branch to open a curriculum PDF or official archive.</p></div><div id="curriculum-content" class="curriculum-content"></div></div></section>';
        const initialRecords=loadStoredCurriculum();
        const initialSignature=curriculumSignature(initialRecords);
        curriculumState.view='regulations';
        curriculumState.regulation=null;
        curriculumState.branch=null;
        renderRegulations(initialRecords);
        if(!curriculumCache.fresh){
            getCurriculumRecords().then(records=>{
                if(curriculumSignature(records)!==initialSignature){
                    renderCurrentCurriculumView(records);
                }
            }).catch(error=>{
                console.warn('[Curriculum] Background refresh failed; showing cached/official archives',error);
            });
        }
    }
    function renderRegulations(records){
        curriculumState.view='regulations';
        curriculumState.regulation=null;
        curriculumState.branch=null;
        const values=[...new Set([...records.map(record=>record.regulation).filter(Boolean),...Object.keys(officialArchives)])].sort();
        const content=document.getElementById('curriculum-content');
        if(!content)return;
        if(!values.length){console.warn('[Curriculum] No regulations were returned from public.curriculum.');content.innerHTML='<div class="empty-state"><i class="fa-regular fa-folder-open"></i><h2>No visible curriculum records</h2><p>Supabase returned no rows for this project.</p></div>';return}
        content.innerHTML='<div class="selection-step"><span class="step-number">01</span><div><h2>Choose a regulation</h2><p>Available in the curriculum database and official SBTET archives.</p></div></div><div class="choice-grid">'+values.map(value=>`<button class="choice-card" data-regulation="${escapeHtml(value)}"><strong>${escapeHtml(value)}</strong><span>View branches <i class="fa-solid fa-arrow-right"></i></span></button>`).join('')+'</div>';
        content.querySelectorAll('[data-regulation]').forEach(button=>button.addEventListener('click',()=>renderBranches(curriculumCache.records||records,button.dataset.regulation)));
    }
    function officialArchiveMarkup(){
        const archives=officialArchives.C26;
        return `<section class="official-source-section"><div class="official-source-heading"><div><span class="source-badge"><i class="fa-solid fa-building-columns"></i> Official SBTET source</span><h2>C26 official archives</h2><p>C26 is shown separately with each official branch ZIP published by SBTET. These files are not copied to this website.</p></div><a class="official-page-link" href="${officialArchivePage}" target="_blank" rel="noopener noreferrer">Open syllabus page <i class="fa-solid fa-arrow-up-right-from-square"></i></a></div><div class="archive-grid">${Object.entries(archives).map(([code,archive])=>`<a class="archive-card" href="${archive.url}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-file-zipper"></i><span><strong>${escapeHtml(archive.label)}</strong><small>C26 ZIP archive · official source</small></span><i class="fa-solid fa-arrow-up-right-from-square archive-arrow"></i></a>`).join('')}</div></section>`;
    }
    function renderBranches(records,regulation){
        curriculumState.view='branches';
        curriculumState.regulation=regulation;
        curriculumState.branch=null;
        const regulationKey=normalizeValue(regulation);
        const databaseBranches=records.filter(record=>normalizeValue(record.regulation)===regulationKey&&String(record.branch||'').trim()&&!(regulationKey==='c24'&&['cse','eee'].includes(normalizeValue(record.branch)))).map(record=>[normalizeValue(record.branch),String(record.branch).trim()]);
        const officialBranchSet=officialArchives[regulationKey.toUpperCase()]||{};
        const officialBranches=Object.keys(officialBranchSet).map(code=>[normalizeValue(code),code]);
        const values=[...new Map([...databaseBranches,...officialBranches]).values()].sort((a,b)=>a.localeCompare(b));
        const content=document.getElementById('curriculum-content');
        if(!content)return;
        content.innerHTML=`<button class="step-back" id="curriculum-back"><i class="fa-solid fa-arrow-left"></i> Regulations</button><div class="selection-step"><span class="step-number">02</span><div><h2>Choose a branch</h2><p>${escapeHtml(regulation)} curriculum</p></div></div><div class="choice-grid branch-grid">${values.map(value=>`<button class="choice-card" data-branch="${escapeHtml(value)}"><strong>${escapeHtml(value)}</strong><span>${escapeHtml(officialBranchSet[value]?officialBranchSet[value].label.split(' — ')[1]:(branchNames[value]||'Engineering branch'))} <i class="fa-solid fa-arrow-right"></i></span></button>`).join('')}</div>`;
        document.getElementById('curriculum-back').addEventListener('click',()=>renderRegulations(curriculumCache.records||records));
        content.querySelectorAll('[data-branch]').forEach(button=>button.addEventListener('click',()=>renderDocumentsForBranch(curriculumCache.records||records,regulation,button.dataset.branch)));
    }
    function renderDocumentsForBranch(records,regulation,branch){
        const branchRecords=records.filter(record=>normalizeValue(record.regulation)===normalizeValue(regulation)&&normalizeValue(record.branch)===normalizeValue(branch));
        renderDocuments(branchRecords,records,regulation,branch);
    }
    function renderDocuments(records,sourceRecords,regulation,branch){
        curriculumState.view='documents';
        curriculumState.regulation=regulation;
        curriculumState.branch=branch;
        const content=document.getElementById('curriculum-content');
        if(!content)return;
        const subtitle=`${escapeHtml(regulation)} · ${escapeHtml(branch)}`;
        const officialArchive=(officialArchives[normalizeValue(regulation).toUpperCase()]||{})[branch]||null;
        const databaseDocuments=normalizeValue(regulation)==='c24'?'':records.map(record=>{const url=String(record.file_url||'').trim();const valid=/^https?:\/\//i.test(url);return `<article class="document-card"><i class="fa-regular fa-file-pdf"></i><div><h3>${escapeHtml(record.title||'Curriculum document')}</h3><p>${subtitle}</p></div>${valid?`<a class="document-action" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">View Curriculum <i class="fa-solid fa-arrow-up-right-from-square"></i></a>`:'<span class="invalid-url">PDF link unavailable</span>'}</article>`}).join('');
        const officialDocument=officialArchive?`<article class="document-card official-document-card"><i class="fa-solid fa-file-zipper"></i><div><h3>${escapeHtml(officialArchive.label)}</h3><p>${subtitle} · Official SBTET ZIP archive</p></div><a class="document-action" href="${officialArchive.url}" target="_blank" rel="noopener noreferrer">Open Archive <i class="fa-solid fa-arrow-up-right-from-square"></i></a></article>`:`<article class="document-card official-document-card"><i class="fa-solid fa-building-columns"></i><div><h3>Official SBTET syllabus source</h3><p>${subtitle} · Official source page</p></div><a class="document-action" href="${officialArchivePage}" target="_blank" rel="noopener noreferrer">Open Source <i class="fa-solid fa-arrow-up-right-from-square"></i></a></article>`;
        content.innerHTML=`<button class="step-back" id="curriculum-back"><i class="fa-solid fa-arrow-left"></i> Branches</button><div class="selection-step"><span class="step-number">03</span><div><h2>Curriculum documents</h2><p>${subtitle}</p></div></div><div class="document-grid">${databaseDocuments}${officialDocument}</div>`;
        document.getElementById('curriculum-back').addEventListener('click',()=>renderBranches(curriculumCache.records||sourceRecords,regulation));
    }
    function bindCards(){document.querySelectorAll('[data-resource]').forEach(card=>card.addEventListener('click',event=>{if(['previous-year-papers','curriculum','attendance','notifications'].includes(card.dataset.resource)){event.preventDefault();navigate(card.dataset.resource)}}))}
    document.getElementById('close-selection').addEventListener('click',closeSelection);
    overlay.addEventListener('click',event=>{if(event.target===overlay)closeSelection()});
    document.addEventListener('keydown',event=>{if(event.key==='Escape')closeSelection()});
    document.addEventListener('click',event=>{if(event.target.closest('.back-link')){event.preventDefault();navigate('resources')}});
    document.getElementById('menu-toggle').addEventListener('click',()=>mobileMenu.classList.toggle('open'));
    mobileMenu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>mobileMenu.classList.remove('open')));
    window.addEventListener('hashchange',renderRoute);
    window.addEventListener('popstate',event=>{if(window.location.hash==='#previous-year-papers') renderPaperView(event.state||{paperView:'branches'});else renderRoute();});
    bindCards();
    hydrateHomeNotifications();
    loadStoredCurriculum();
    setTimeout(()=>getCurriculumRecords().catch(error=>console.warn('[Curriculum] Prefetch failed',error)),800);
});
