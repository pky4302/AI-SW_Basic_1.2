# AI-SW_Basic_1.2
버튼 누르면 화면이 스르륵 바뀌는 요즘 웹사이트 만들기

vercel 배포: https://my-study-efegc8fay-park-05b6.vercel.app/

```
< 웹서비스 내용 >

학습 기록을 하는 웹서비스이다.
학습 제목, 학습 과목, 날짜를 입력 후 저장할 수 있습니다.
기록에 대해 조회 저장 수정 삭제할 수 있습니다.

```

```
< REACT 시작 및 Vite 이해>

REACT는 웹 개발 시 상태관리를 체계적이고 효율적으로 하기 위해 개발자들이 만들어 놓은 웹 개발 라이브러리 프래임워크 이다.
Node.js를 설치하고 npm을 통해 REACT 기반 프래임워크로 프로젝트를 만들 수 있다.

Node.js: 컴퓨터에서 JS를 실행하는 환경(브라우저에서 실행하는 것이 아니라)

npm: Node.js를 설치하면 함께 제공되는 패키지 관리 도구(여기서 REACT 라이브러리 프래임워크를 설치할 수 있음)

REACT 기반 프로젝트 만들기 명령어 => npm create vite@latest my-study-log -- --template react 


위 명령어를 쓰면 REACT 기반 프로젝트(my-study-log) 디렉터리가 생성되면서 vite 웹서버 프로그램도 내 컴퓨터에 설치가 된다.
원초적인 HTML, CSS, JS를 활용했을 때는 로컬에 있는 소스코드 디렉토리를 브라우저에서 주소로 요청받아 로컬의 코드를 화면에
보여주었다면, REACT의 경우는 일반 JS를 사용하지 않고 JSX를 사용하기 때문에 브라우저에서 로컬에 있는 소스코드를 바로 받을
수는 있지만, JSX를 브라우저가 읽을 수 없어서 JS로 변환 후 브라우저가 해석할 수 있도록해야한다. 이를 가능하게 하기 위해서,
개발 모드에서 Vite 웹 서버를 활용하는 것이다. Vite는 로컬의 코드를 받아서 브라우저가 읽을 수 있도록 JS로 바꾼 후 브라우저
에서는 현재 내 컴퓨터에 설치된 웹서버 Vite에 요청한다. 웹서버 기본 포트는 5173이고 요청받은 Vite는 응답으로 정제된
소스코드를 브라우저에 넘겨주어 브라우저에 화면을 표시하게 된다.

```

```

< 컴포넌트 구조 >

1. 헤더
2. 검색바
3. 기록폼
4. 기록리스트
5. 기록카드
6. 네비게이션
7. 로딩 메시지
8. 에러 메시지
9. 빈목록 메시지

< 페이지 >

1. 홈 페이지 (/) - 홈은 조회 저장 수정 삭제 모두 가능하도록 만든 공간임.
2. 기록등록 페이지 (/record/new)
3. 기록상세 페이지 (/record/{id})
4. 기록수정 페이지 (/record/{id}/edit)
5. 404 페이지

< App() >

최상위 컴포넌트로, 라우터를 설정하고 이를 main.jsx에서 index.html에 div에 적용하여 HTML 랜더링 이루어짐.

```

```

< 코드 기본 구조 >

1. 깊은 props 활용 학습을 위해서 홈(/)페이지를 CRUD 관련 컨포넌트의 부모로 활용하여, props를 계속 자식으로 내보내는 실습을 함.

2. 그 외 기록상세페이지, 기록수정페이지, 기록등록페이지의 경우는 홈페이지를 부모로 삼지 않고 hooks에서 상태관리한 것을 받아오는
   방법으로 구현함.

3. useState를 활용한 상태관리

  코드 전부 useState에 의해 상태가 관리된다. useState는 구조분해할당으로 이루어져 있다.
  변수가 할당되어 배열에 존재하는 데 [0]은 주 상태, [1]은 상태변경함수로 이루어져 있다.
  상태변경함수가 호출되면 주 상태가 변경되고 변경된 상태변수 값을 JSX의 컴포넌트 함수 return 부에
  적용 후 DOM 조작이 일어난다. 일반 JS를 사용할 땐 개발자가 요소를 직접 찾아 DOM 조작을 하고 바뀐 부분을 브라우저가
  랜더링하는 방식이라면, REACT에서는 개발자가 상태만 관리하고 바뀐 부분에 대해서는 REACT가 기존 것과 바뀐 DOM을 직접
  찾아 해당 부분만 브라우저에 랜더링하도록 되어있다.

4. 상태 record 배열 및 records table 속성

   id, title, subject, date, create_at

5. supabase DB 저장소와 연결

  supabase에서 생성한 project에 학습 기록 데이터를 담을 table을 정의 생성 하고 이 데이터를 프론트에서 주고 받기 위해
  .env 환경변수 파일에 해당 supabase 프로젝트의 url과 API 키를 설정 후 supabase에 연결할 수 있도록 createClient()를 통해
  통신 객체를 .env에서 받아와 만들어 준다. 만들어진 supabase 통신 객체를 통해 CRUD 구현을 할 수 있고,
  lib 폴더에 records.js 에 CRUD 함수를 정의해 둔다.

    getRecods() 조회
    getRecordById(기록id) 상세조회
    createRecord(기록배열) 입력
    updateRecord(기록id, 기록배열) 수정
    deleteRecord(기록id) 삭제

  supabase에 연결되어 있다면 호출하여 활용.

```

```

< 코드 리뷰 >

1.홈 (/) 에서 상태 관리하기

  홈이 CRUD의 부모로 삼고 있어 HomePage() 함수에서 상태변수를 정의하고 관리한다. 상태변수를 pops로 자식에 전달하는 방식.

  1-1.기록추가(저장)

      기록추가는 기록폼 컴포넌트에서 이루어진다. 기록폼(RecordForm)은 홈의 자식이므로 홈에서 기록폼에 필요한 상태를 props로 전달한다.
      제목(newTitle)과 새로운 과목(newSubject), 새로운 날짜(newDate) 그리고 이들의 상태변경함수를 props로 전달한다.
      기록폼안에 있는 input 태그는 문자가 들어가는 이벤트 정보를 매개변수 삼아 작성되는 순간 문자를 하나씩 인식하여 value값을
      변경하도록 하는 태그 속성 onChange가 설정되어있어 문자가 바뀌는 매순간 value값이 바뀌도록한다. 이러한 것이 가능한 이유는,
      부모에게서 받은 props의 상태변경함수가 onChange에서 상태가 바뀌게 되면, 부모 컨포넌트의 상태도 바뀌게 되니 부모 컨포넌트가
      재실행되고 부모의 상태가 바뀌었으니 기록폼의 value 값 props가 부모의 바뀐 상태를 다시 받고 DOM조작이 일어나고 REACT가
      기존과 바뀐 값을 비교하여 브라우저에 바뀐 DOM만 화면에 나타나게 하는 과정이 있어서이다. 즉 기록폼 내용을 작성하면 부모의
      상태가 달라지고 달라진 상태를 계속 관리하며 사용하면 되는 것이다. (부모의 상태가 바뀔 때 부모 컨포포넌트는 재실행됨)

      기록폼의 버튼을 누르면 이 또한 props로 받은 기록추가 함수를 사용하게 되는 데 지금까지 바뀐 기록 내용 상태를 사용하게된다.
      부모에 addRecord()를 호출하게 되고 함수 내부에 creatRecord() 라는 supabase와 연동되어 있는 함수를 호출하여 상태변수를
      적용하고 supabase에 저장을 하게 된다. createRecord()의 반환값(기록배열)을 변수에 담은 후, 홈 페이지 부모의 상태변경을 일
      으켜 상태가 업데이트(마운트 아님)되면 기존 기록과 추가된 기록이 화면에 나타나도록 하기위해
      setRecords([...records, savedRecord])을 추가.
      [...records, savedRecord] => 기존 기록과 추가한 기록을 합쳐 새로운 배열을 만들겠다는 뜻.
      이와같이 버튼을 누르면 부모에 함수가 호출되고 동시에 상태변경도 일어나 부모 컨포넌트가 재실행되고 최신화된 내용이 화면에 나오게 됨.
      화면에 나오는 이유는 부모의 records라는 상태가 기록리스트 컴포넌트에서 props으로 받아져 사용되기 때문이다.
      (해당 프로젝트에서 records 상태는 필터를 적용하여 'filteredRecords'라는 변수로 담아 props로 내보냄.) 


   1-2.기록조회(마운트)

       supabase table에 저장된 기록은 홈 페이지 화면에 들어왔을 때 나타나야한다. supabase에 저장된 값을 변수로 담은 후
       상태변경함수에 적용하여 records를 업데이트하도록 하는 데 이는 첫 마운트가 일어날 때 또는 새로고침 하였을 때 포함하여
       항상 최신 정보를 갱신할 수 있어야한다. 그래서 useEffect() 를 사용하여 첫마운트 호출시점을 명확히 지정하여 조회하도록 한다.
       useEffect() 내부에 콜백함수 중 supabase 연동 조회 함수 getRecord()를 호출하고 반환값을 변수에 담은 후 상태변경함수에 적용하여
       records의 상태를 변경하면 첫 마운트 (새로고침 포함)에서 화면에 최신 정보가 나타난다.
                    
      
   1-3.RecordList 컴포넌트와 RecordCard 컴포넌트
       (해당 프로젝트에서 records 상태는 필터를 적용하여 'filteredRecords'라는 변수로 담아 props로 내보냄.)

       해당 컴포넌트는 1-1, 1-2에서 상태변경된 records를 사용하여 내용을 보여주는 컴포넌트이다. RecordList는 부모에서 출발하는
       컴포넌트로 자식 RecrodCard에서 상태변경 관리할 수 있는 props를 던져주는 컴포넌트이다. 즉 부모에 있는 함수, 상태를 자식에게 준다는 것.
       RecordCard는 부모의 records 상태를 props로 받고 .map(records ...) 순회를 통해 카드 하나 하나의 양식을 독립적으로 만들어 준다.
       
       RecordCard는 처음 마운트 때 바뀐 상태변수를 props로 받아왔기에 기록카드화면에 그대로 반영이 된다.
       기록카드에서 수정버튼을 눌러 내용을 수정할 수 있는 데, 수정 또한 부모로 부터 받은 props에 의해 구현된다.

       수정버튼을 누르면, 상태변경이 일어난다. editingId라는 상태가 맨처음 빈값이였다가 버튼 onClick의 onEdit이라는 상태변경함수에 의해
       editingId 상태를 현재 해당하는 기록카드의 id값으로 바뀌면 부모상태가 바뀌고 다시 부모 컴포넌트가 재실행된다. 새로 나타난 editingId
       와 현 기록카드 id가 같다면 수정 input 태그가 나타나고 저장 버튼과 취소 버튼이 뜨도록 재랜더링된다. 수정 버튼을 누르면 맨처음 수정할
       내용이 보이는 이유는, 수정버튼 onClick의 onEdit() 상태변경함수의 매개변수가 현 기록카드의 제목과 과목을 props로 받고 그것을 다시
       onEdit() 상태변경함수로 editTitle, editSubject로 상태를 바꾼 후 부모 컨포넌트가 재실행되면서 input의 value에 적용되었기 때문임.

       후, 수정 input 태그는 onChange()에 의해 1-1 방식과 동일한 원리로 value값을 상태 변경으로 조작 후 변경된 상태를 토대로
       저장 버튼에 있는 onClick에 onSave 함수를 실행 시켜 수정 저장한다.

       1-3-1.수정 저장

             수정 저장 버튼을 누르면 부모의 saveEdit(id)이 호출됨, supabase table에서 어떤 행을 수정할 지 알아야하니 현 기록카드의 id가
             매개변수로 들어가 적용됨. 함수 내부에 supabase연동 수정 함수 updateRecord()를 콜백하고 기록카드에서 상태변경된 input value
             의 값이 부모 재실행으로 저장되어 있을 것이니 매개변수에 적용하여 table을 수정한다.
             마지막으로 수정된 것이 마운트가 아닌 상태 변경으로 화면에 보이기 위해,  기존 records 상태에서 .map으로 순회하여 현 수정한
             기록카드와 id가 같으면 수정된 기록카드를 보이도록 함.
             
       1-3-2.삭제

             1-3-1 수정 저장과 같이 RecordCard에 삭제버튼을 누르면 onClick에 onDelete() 가 호출된다.
             onDelete() props는 부모에 handleDeleteRecord() 이고 내부에 콜백으로 supabase 연동 삭제 함수 deleteRecord()가 작동된다.
             해당 id로 table에서 찾아 제거하고, records의 상태변경을 통해 삭제된 것을 보여주어야한다. 그러기 위해 상태변경함수에
             records.filter()로 삭제된 id가 아닌 것만 보이도록 상태변경하여 화면에 보이도록 함.


   1-4.검색바와 records

       searchTerm 상태변수를 사용한다. 맨처음 마운트되었을 때 상태변경되는 records를 .sort() 를 통해 날짜 순으로 배열 정렬 후,
       이것을 다시 검색 시 기록의 제목과 과목 명칭이 검색어에 포함되는 기록만 걸러내도록 .filter() 를 사용.
       검색어가 제목 또는 과목에 포함되어 있으면 true 아니면 false 를 반환하여 true인 것만 records에 속하도록 한다.

       searchTerm가 검색바 컴포넌트의 input 에서 상태변경이 일어나면, 부모에서 상태가 변하고, 홈이 재실행되면서 .filter() 가
       호출되어 searchTerm 상태를 통해 true 또는 false를 판단하여 ture인 것만 배열에 걸러지고 RecordCard에서
       records={filteredRecords} props 전달을 통해 검색어에 포함되는 기록카드가 화면에 보여지게 된다.
       평상시 검색어가 빈 값의 경우 항상 참이므로 모든 기록이 카드에 보여지게 된다.
          


2. hooks를 활용한 기록추가페이지와 기록수정페이지 구현

   상세조회 페이지, 수정페이지는 처음 접속했을 때, 값을 supabase에서 조회하여 화면에 나타나야 한다.
   1-2의 조회처럼 useEffect()를 사용하되 의존성 배열에 id를 넣어 id가 바뀌면 컴포넌트를 다시 실행하고
   supabase에서 조회 작업을 거쳐 값을 보여준다. useRecord() 라는 JS 함수로 export하고
   반환값으로 return { record, loading, error} 상태변경 값을 준다.

   상세페이지에서는  const { record, loading, error } = useRecord(id) 식으로 상태를 불러와 record 상태에서 제목, 과목, 날짜를
   추출하여 화면에 보여준다.

   수정페이지에서는 const { record, loading, error } = useRecord(id) 식으로 상태를 불러오고
   수정할 내용이 먼저 나와야하기 때문에 record가 있다면 값을 useEffect에서 
   editTitle, editSubject, editDate의 상태로 변경 후, 수정페이지 컴포넌트
   return 에 input 태그 value 속성 명칭과 똑같이 하여 화면에 나타나게 한다.
   후 handleUpdate() 를 적용한 저장 버튼을 누르면 함수에 supabase 연동 수정 updateRecord() 가 콜백되어 table 수정이 일어난다.
   추가로 navigate() 를 사용해 수정이 끝나면 다시 상세화면으로 넘어가도록 함. 그러면 상세페이지에서는 다시 useEffect()에 의해
   supabase에 최신 정보를 조회하게 된다.
   

3. 그 외 컴포넌트와 페이지

   3-1.기록추가페이지

       부모 자식 간 관계없이 페이지 자신 하나만 존재함. supabase 연동 입력함수 createRecord()를 호출하되, 매개변수 기록 배열의
       요소값은 페이지 함수 return의 input 태그 value 속성의 상태변경에 따라 함수 재실행으로 적용되어 입력함수가 실행된다.

   3-2.EmptyState 
         
       홈페이지에서 records의 배열 요소 수가 0개이면 RecordList가 실행되지 않고 빈화면 props로 메시지가 담긴 화면을 띄움.

   3-3.Loading

       loading이라는 bool값 상태를 활용하여 예로 DB에서 작업이 끝나면 false, 끝나지 않으면 true로 주어 if문에서 컴포넌트를 작동시킴.

   3-4.ErrorState

       db 작업 중 오류가 catch되었을 때 error 라는 메시지 상태를 변화시켜 if문에서 메시지가 존재하면 컴포넌트를 실행할 수 있도록 함.

```

```

4. supabase RLS 설정

   조회, 수정, 삭제, 입력 모두 anon(로그인 구현이 없기 때문) 모든 방문자에게 회원별 권한 구분없이 CRUD 권한 제공

   SELECT => USING(true)
   INSERT => WITH CHECK(true)
   UPDATE => USING(true) + WITH CHECK(true)
   DELETE => USING(true)

4. Vercel 배포와 supabase 환경변수 

   배포는 Vercel이 직접한다. 내 컴퓨터의 프로젝트 폴더를 빌드하고 빌드된 파일을 배포하여 사용자 브라우저에 실행되도록 한다.
   빌드라는 것은, 브라우저에서 실행할 수 있도록 정제된 상태의 결과물로 만드는 작업이다.
   React 프로젝트의 경우 로컬 개발환경에서 브라우저로 실행하기 위해서 Vite 웹서버를 활용했다. 하지만 배포가 되었을 땐 더 이상 
   Vite를 사용하지 않는다. 대신 Vite의 작업을 빌드를 통해 결과물을 dist폴더에 저장하고 dist폴더를 배포하면 사용자 브라우저에서
   실행되도록하는 과정을 거치게 된다.

   개발 서버 실행 시에는 Vite를 사용하여 .env에 있는 supabase 환경변수 Vite_~를 읽어들여 supabaseUrl과 supabasekey 변수를 만들어
   supabase 통신 객체를 만들 수 있었다면, 배포를 위한 빌드에서는 Vite가 Vercel에 등록한 .env 또는 프로젝트 폴더에 있는 .env를 읽고
   supabaseUrl과 supabasekey 에 들어갈 환경변수의 실제값을 가져와 해당 React코드를 브라우저 실행 가능한 배포 형태로 변환하여 dist폴더에
   저장하는 과정으로 이루어진다.
   

   
                           프로젝트 폴더 .env 또는 Vercel에 등록된 .env => 
                                             VITE_SUPABASE_URL=Supabase 프로젝트 주소
                                             VITE_SUPABASE_ANON_KEY=Supabase 공개 키
                           
                           VITE_: Vite는 기본적으로 VITE_ 로 시작하는 환경변수만 브라우저 코드에 노출한다.

  
                 
   Vercel CLI로 내 컴퓨터에서 vercel 명령어를 사용하여 배포할 수 있는 환경에서 작업 이루어짐.
   내 컴퓨터 React 프로젝트 파일을 Vercel에 전달하고 배포요청 => Vercel 서버에 프로젝트 빌드 및 배포

   1. npm install -g vercel          => Vercel CLI 설치
   2. vercel login                   => Vercel 로그인
   3. vercel --prod                  => 배포

   Vercel이 직접 빌드 실행함
   1. 프로젝트 코드를 Vercel에 업로드
   2. Vercel이 빌드 명령어 npm run build 실행
   3. Vite가 빌드를 수행 후 dis 폴더 만듦
   4. Vercel이 dist 폴더의 파일을 배포

   
   
```
