import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{f as l,w,e as m,u as f}from"./index-BYKaB_il.js";import{r as d}from"./iframe-Bv447dfL.js";import{t as E,C as i}from"./Calendar-NPnygOBX.js";import{B as ee}from"./Bell-D9n2UMhM.js";import{I as ne,M as N,D as te}from"./types-2sDnptjW.js";import{u as oe}from"./uniqueSvgIds-0vWoh-Lt.js";import{V as ie}from"./VStack-BwM3h_HG.js";import{T as S}from"./Text-BVNNBXXU.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Ca4j9_td.js";import"./Box-oC7Ifo37.js";import"./mergeStyles-Dw1fI3XI.js";import"./Grid-EDQc8QGK.js";import"./Flex-K9Br-lyY.js";import"./colors-B5_xS8Kn.js";import"./Stack-CYbWnriw.js";const ae=({size:t=te,active:a=!1,color:s,title:r,...n})=>{const c=s?ne[s]:a?N.active:N.inactive;return e.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 20 20",width:t,height:t,fill:c,color:c,"aria-hidden":r?void 0:!0,"aria-label":r,role:r?"img":void 0,...n,children:[r&&e.jsx("title",{children:r}),e.jsx("path",{d:"M10 11.4905L4.78327 16.7072C4.58809 16.9024 4.33967 17 4.03802 17C3.73638 17 3.48796 16.9024 3.29278 16.7072C3.09759 16.512 3 16.2636 3 15.962C3 15.6603 3.09759 15.4119 3.29278 15.2167L8.50951 10L3.29278 4.78327C3.09759 4.58809 3 4.33967 3 4.03802C3 3.73638 3.09759 3.48796 3.29278 3.29278C3.48796 3.09759 3.73638 3 4.03802 3C4.33967 3 4.58809 3.09759 4.78327 3.29278L10 8.50951L15.2167 3.29278C15.4119 3.09759 15.6603 3 15.962 3C16.2636 3 16.512 3.09759 16.7072 3.29278C16.9024 3.48796 17 3.73638 17 4.03802C17 4.33967 16.9024 4.58809 16.7072 4.78327L11.4905 10L16.7072 15.2167C16.9024 15.4119 17 15.6603 17 15.962C17 16.2636 16.9024 16.512 16.7072 16.7072C16.512 16.9024 16.2636 17 15.962 17C15.6603 17 15.4119 16.9024 15.2167 16.7072L10 11.4905Z"})]})};ae.displayName="Close";const de=typeof window<"u"?d.useLayoutEffect:d.useEffect,re=({size:t=te,title:a,...s})=>{const r=d.useRef(null);return de(()=>{r.current&&oe(r.current)},[]),e.jsxs("svg",{ref:r,xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 22 22",width:t,height:t,fill:"none","aria-hidden":a?void 0:!0,"aria-label":a,role:a?"img":void 0,...s,children:[a&&e.jsx("title",{children:a}),e.jsx("path",{d:"M7.99951 14.9995H4.16539C3.52135 14.9995 2.99951 14.5182 2.99951 13.9241V8.07493C2.99951 7.48086 3.52135 6.99951 4.16539 6.99951H7.99951V14.9995Z",fill:"url(#paint0_linear_1797_7914)"}),e.jsx("path",{d:"M7.99951 15.0555V6.94299L16.6748 2.10594C17.29 1.76304 17.9995 2.29037 17.9995 3.09158V18.9075C17.9995 19.7082 17.29 20.236 16.6748 19.8931L7.99951 15.0555Z",fill:"#F9BEC3"}),e.jsx("path",{d:"M17.9995 7.99951H19.6005C20.3733 7.99951 20.9995 8.72154 20.9995 9.61263V12.3864C20.9995 13.2775 20.3733 13.9995 19.6005 13.9995H17.9995",fill:"url(#paint1_linear_1797_7914)"}),e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"paint0_linear_1797_7914",x1:"3.37451",y1:"6.99951",x2:"10.0036",y2:"10.5212",gradientUnits:"userSpaceOnUse",children:[e.jsx("stop",{stopColor:"#F5A1A8"}),e.jsx("stop",{offset:"1",stopColor:"#FD3848"})]}),e.jsxs("linearGradient",{id:"paint1_linear_1797_7914",x1:"18.2245",y1:"7.99951",x2:"22.5443",y2:"9.8354",gradientUnits:"userSpaceOnUse",children:[e.jsx("stop",{stopColor:"#F5A1A8"}),e.jsx("stop",{offset:"1",stopColor:"#FD3848"})]})]})]})};re.displayName="SpeakerColored";function le(t,a){return+E(t)<+E(a)}const ke={title:"Components/Calendar",component:i,subcomponents:{"Calendar.Nav":i.Nav,"Calendar.CategoryDot":i.CategoryDot},parameters:{layout:"padded"},tags:["autodocs"],argTypes:{today:{control:"date"},events:{control:"object"},size:{control:"radio",options:["sm","md",void 0],description:"undefined(Auto)일 때는 화면 크기에 따라 반응형으로 동작합니다."},selectedStartDate:{control:"date"},selectedEndDate:{control:"date"}},args:{onDateClick:l(),onEventClick:l(),onPrevMonth:l(),onNextMonth:l(),onMonthChange:l()}},se=[{id:0,title:"행사",startDate:"2025-09-29",color:"red"},{id:1,title:"개천절",startDate:"2025-10-03",color:"red"},{id:2,title:"추석",startDate:"2025-10-06",color:"red"},{id:3,title:"수도권",startDate:"2025-10-07",color:"purple"},{id:4,title:"모꼬지",startDate:"2025-10-08",color:"orange"},{id:5,title:"한글날",startDate:"2025-10-09",color:"red"},{id:6,title:"크자회",startDate:"2025-10-09",color:"skyblue"},{id:7,title:"중간고사",startDate:"2025-10-27",endDate:"2025-10-29",color:"blue"},{id:8,title:"팀 회의",startDate:"2025-10-23",color:"orange"},{id:9,title:"1text 긴 텍스트 테스트긴 텍스트 테스트 긴 텍스트 테스트",startDate:"2025-10-11",endDate:"2025-10-23",color:"gray"},{id:10,title:"2text 긴 텍스트 테스트긴 텍스트 테스트 긴 텍스트 테스트",startDate:"2025-10-18",endDate:"2025-10-26",color:"gray"},{id:11,title:"3text 긴 텍스트 테스트긴 텍스트 테스트 긴 텍스트 테스트",startDate:"2025-10-21",endDate:"2025-10-26",color:"gray"},{id:12,title:"4text 긴 텍스트 테스트긴 텍스트 테스트 긴 텍스트 테스트",startDate:"2025-10-15",endDate:"2025-10-27",color:"gray"},{id:13,title:"5text 긴 텍스트 테스트긴 텍스트 테스트 긴 텍스트 테스트",startDate:"2025-10-11",endDate:"2025-10-22",color:"gray"},{id:14,title:"6text 긴 텍스트 테스트긴 텍스트 테스트 긴 텍스트 테스트",startDate:"2025-10-11",endDate:"2025-10-23",color:"gray"},{id:15,title:"7text 긴 텍스트 테스트긴 텍스트 테스트 긴 텍스트 테스트",startDate:"2025-10-11",endDate:"2025-11-03",color:"gray"},{id:16,title:"8text 긴 텍스트 테스트긴 텍스트 테스트 긴 텍스트 테스트",startDate:"2025-11-01",endDate:"2025-11-07",color:"gray"}],o={args:{className:"border border-gray-100",defaultMonth:new Date(2025,9,1),today:new Date(2025,9,1),events:se}},u={args:{...o.args,size:"sm"}},h={args:{...o.args,size:"md"}},g={args:{...o.args,events:[{id:"midterm",title:"중간고사",startDate:"2025-10-27",endDate:"2025-10-29",color:"blue"}],onOpenDateEvents:l()},render:t=>e.jsxs(e.Fragment,{children:[e.jsx(i,{...t}),e.jsxs("div",{className:"mt-3 flex items-center gap-2",children:[e.jsx(i.CategoryDot,{color:"blue"}),"시험 일정"]})]}),play:async({args:t,canvasElement:a})=>{const s=w(a),r=s.getByRole("button",{name:/10월 26일/}),n=s.getByRole("button",{name:/10월 28일.*일정 1개/}),c=n.querySelector(":scope > span:nth-child(2) > span");if(await m(r).toBeDisabled(),await m(n).toHaveStyle({pointerEvents:"none"}),!c)throw new Error("일정의 두 번째 날짜에 블록이 있어야 합니다.");await f.click(c),await f.click(w(n).getByText("28",{exact:!0})),n.focus(),await f.keyboard("{Enter}"),await m(t.onOpenDateEvents).toHaveBeenCalledTimes(3);for(const p of[1,2,3])await m(t.onOpenDateEvents).toHaveBeenNthCalledWith(p,new Date(2025,9,28),n);await m(t.onDateClick).not.toHaveBeenCalled(),await m(t.onEventClick).not.toHaveBeenCalled()}},v={args:{...o.args,selectedStartDate:void 0,selectedEndDate:void 0},render:t=>{const[a,s]=d.useState(t.selectedStartDate),[r,n]=d.useState(t.selectedEndDate);d.useEffect(()=>{s(t.selectedStartDate)},[t.selectedStartDate]),d.useEffect(()=>{n(t.selectedEndDate)},[t.selectedEndDate]);const c=p=>{var b;!a||a&&r?(s(p),n(void 0)):le(p,a)?(s(p),n(a)):n(p),(b=t.onDateClick)==null||b.call(t,p)};return e.jsx(i,{...t,selectedStartDate:a,selectedEndDate:r,onDateClick:c})},parameters:{docs:{description:{story:"시작일과 종료일을 클릭하면 파란색 범위가 그려지는 것을 테스트할 수 있습니다."}}}},D={render:t=>{const a=r=>{var n;console.log("스토리 레이어 - 이전 달:",r),(n=t.onPrevMonth)==null||n.call(t,r)},s=r=>{var n;console.log("스토리 레이어 - 다음 달:",r),(n=t.onNextMonth)==null||n.call(t,r)};return e.jsx(i,{...t,onPrevMonth:a,onNextMonth:s})},args:{className:"border border-gray-100",defaultMonth:new Date(2025,9,1),today:new Date(2025,9,1),events:se}},x={args:{...o.args,size:"sm",headerAction:e.jsxs("button",{onClick:l,className:"relative cursor-pointer hover:opacity-70",children:[e.jsx(ee,{color:"gray-400",size:20}),e.jsx("span",{className:"absolute -top-0.5 -right-0.5 size-1.25 rounded-full bg-red-400"})]})},parameters:{docs:{description:{story:"headerAction으로 헤더 오른쪽에 버튼을 넣는 예시입니다. 헤더 flex의 마지막 요소로 오른쪽 끝에 배치됩니다."}}}},y={args:{...o.args},render:t=>{const[a,s]=d.useState(!0);return e.jsx(i,{...t,banner:a?e.jsxs("div",{className:"relative flex items-center rounded-lg bg-gray-100 px-4 py-3",children:[e.jsx(re,{size:26,className:"mr-5 shrink-0"}),e.jsxs(ie,{gap:"none",children:[e.jsx(S,{typography:"subtitle-16-bold",textColor:"gray-700",children:"새 알림"}),e.jsx(S,{typography:"body-14-medium",textColor:"gray-400",children:"2학기 학사일정이 업데이트되었습니다."})]}),e.jsx("button",{type:"button",onClick:()=>s(!1),"aria-label":"배너 닫기",className:"absolute top-3 right-4 shrink-0 cursor-pointer hover:opacity-70",children:e.jsx(ae,{size:20,color:"gray-400"})})]}):void 0})},parameters:{docs:{description:{story:"banner로 헤더와 달력 그리드 사이에 영역을 넣는 예시입니다. 공지 배너, 안내문 등 서비스에서 필요한 내용을 자유롭게 넣을 수 있습니다."}}}},C={args:{...o.args,className:"border-none"},render:t=>{const[a,s]=d.useState(t.defaultMonth??new Date);return e.jsx("div",{className:"h-140 overflow-y-auto rounded-lg border border-gray-100",children:e.jsxs("div",{className:"mx-auto max-w-300",children:[e.jsx("div",{className:"z-sticky sticky top-0 bg-white md:static",children:e.jsx(i.Nav,{month:a,onMonthChange:s,headerAction:e.jsx("div",{className:"md:hidden",children:e.jsxs("button",{onClick:l(),className:"relative cursor-pointer hover:opacity-70",children:[e.jsx(ee,{color:"gray-400",size:20}),e.jsx("span",{className:"absolute -top-0.5 -right-0.5 size-1.25 rounded-full bg-red-400"})]})})})}),e.jsx(i,{...t,hideHeader:!0,month:a,onMonthChange:s}),e.jsx("div",{className:"m-4 h-45 rounded-lg bg-gray-50"})]})})},parameters:{viewport:{options:{mobile:{name:"Mobile (375px)",styles:{width:"375px",height:"720px"},type:"mobile"}}},docs:{description:{story:"홈화면처럼 캘린더 아래에 다른 컴포넌트가 이어지고, 월 표시 헤더가 상단에 계속 고정되어야 하는 경우입니다. Calendar에 `hideHeader`를 주고 `Calendar.Nav`를 홈화면 컨테이너의 직계 자식으로 올린 뒤 sticky를 걸면, 캘린더 영역을 지나 아래 섹션까지 스크롤해도 헤더가 남습니다. 월 상태는 `month`/`onMonthChange`로 Nav와 Calendar가 공유합니다. `md:static`이 걸려 있어 **768px 미만에서만 고정**되며, 그 이상에서는 일반 헤더처럼 함께 스크롤됩니다 — 확인을 위해 모바일 뷰포트로 열립니다."}}},globals:{viewport:{value:"mobile"}}};var k,j,M;o.parameters={...o.parameters,docs:{...(k=o.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    className: 'border border-gray-100',
    defaultMonth: new Date(2025, 9, 1),
    today: new Date(2025, 9, 1),
    events: mockEvents
  }
}`,...(M=(j=o.parameters)==null?void 0:j.docs)==null?void 0:M.source}}};var _,B,H;u.parameters={...u.parameters,docs:{...(_=u.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    ...Default_Responsive.args,
    size: 'sm'
  }
}`,...(H=(B=u.parameters)==null?void 0:B.docs)==null?void 0:H.source}}};var z,R,O;h.parameters={...h.parameters,docs:{...(z=h.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    ...Default_Responsive.args,
    size: 'md'
  }
}`,...(O=(R=h.parameters)==null?void 0:R.docs)==null?void 0:O.source}}};var L,V,A;g.parameters={...g.parameters,docs:{...(L=g.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    ...Default_Responsive.args,
    events: [{
      id: 'midterm',
      title: '중간고사',
      startDate: '2025-10-27',
      endDate: '2025-10-29',
      color: 'blue'
    }],
    onOpenDateEvents: fn()
  },
  render: args => <>
      <Calendar {...args} />
      <div className="mt-3 flex items-center gap-2">
        <Calendar.CategoryDot color="blue" />
        시험 일정
      </div>
    </>,
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const emptyDate = canvas.getByRole('button', {
      name: /10월 26일/
    });
    const date = canvas.getByRole('button', {
      name: /10월 28일.*일정 1개/
    });
    const eventBar = date.querySelector<HTMLElement>(':scope > span:nth-child(2) > span');
    await expect(emptyDate).toBeDisabled();
    await expect(date).toHaveStyle({
      pointerEvents: 'none'
    });
    if (!eventBar) throw new Error('일정의 두 번째 날짜에 블록이 있어야 합니다.');
    await userEvent.click(eventBar);
    await userEvent.click(within(date).getByText('28', {
      exact: true
    }));
    date.focus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onOpenDateEvents).toHaveBeenCalledTimes(3);
    for (const call of [1, 2, 3]) {
      await expect(args.onOpenDateEvents).toHaveBeenNthCalledWith(call, new Date(2025, 9, 28), date);
    }
    await expect(args.onDateClick).not.toHaveBeenCalled();
    await expect(args.onEventClick).not.toHaveBeenCalled();
  }
}`,...(A=(V=g.parameters)==null?void 0:V.docs)==null?void 0:A.source}}};var T,F,W;v.parameters={...v.parameters,docs:{...(T=v.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    ...Default_Responsive.args,
    selectedStartDate: undefined,
    selectedEndDate: undefined
  },
  render: args => {
    const [startDate, setStartDate] = useState<Date | undefined>(args.selectedStartDate);
    const [endDate, setEndDate] = useState<Date | undefined>(args.selectedEndDate);
    useEffect(() => {
      setStartDate(args.selectedStartDate);
    }, [args.selectedStartDate]);
    useEffect(() => {
      setEndDate(args.selectedEndDate);
    }, [args.selectedEndDate]);
    const handleDateClick = (date: Date) => {
      if (!startDate || startDate && endDate) {
        setStartDate(date);
        setEndDate(undefined);
      } else {
        if (isBefore(date, startDate)) {
          setStartDate(date);
          setEndDate(startDate);
        } else {
          setEndDate(date);
        }
      }
      args.onDateClick?.(date);
    };
    return <Calendar {...args} selectedStartDate={startDate} selectedEndDate={endDate} onDateClick={handleDateClick} />;
  },
  parameters: {
    docs: {
      description: {
        story: '시작일과 종료일을 클릭하면 파란색 범위가 그려지는 것을 테스트할 수 있습니다.'
      }
    }
  }
}`,...(W=(F=v.parameters)==null?void 0:F.docs)==null?void 0:W.source}}};var P,I,U;D.parameters={...D.parameters,docs:{...(P=D.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: args => {
    const handlePrev = (date: Date) => {
      console.log('스토리 레이어 - 이전 달:', date);
      args.onPrevMonth?.(date);
    };
    const handleNext = (date: Date) => {
      console.log('스토리 레이어 - 다음 달:', date);
      args.onNextMonth?.(date);
    };
    return <Calendar {...args} onPrevMonth={handlePrev} onNextMonth={handleNext} />;
  },
  args: {
    className: 'border border-gray-100',
    defaultMonth: new Date(2025, 9, 1),
    today: new Date(2025, 9, 1),
    events: mockEvents
  }
}`,...(U=(I=D.parameters)==null?void 0:I.docs)==null?void 0:U.source}}};var Z,q,G;x.parameters={...x.parameters,docs:{...(Z=x.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    ...Default_Responsive.args,
    size: 'sm',
    headerAction: <button onClick={fn} className="relative cursor-pointer hover:opacity-70">
        <Bell color="gray-400" size={20} />
        <span className="absolute -top-0.5 -right-0.5 size-1.25 rounded-full bg-red-400" />
      </button>
  },
  parameters: {
    docs: {
      description: {
        story: 'headerAction으로 헤더 오른쪽에 버튼을 넣는 예시입니다. 헤더 flex의 마지막 요소로 오른쪽 끝에 배치됩니다.'
      }
    }
  }
}`,...(G=(q=x.parameters)==null?void 0:q.docs)==null?void 0:G.source}}};var K,J,Q;y.parameters={...y.parameters,docs:{...(K=y.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    ...Default_Responsive.args
  },
  render: args => {
    const [bannerVisible, setBannerVisible] = useState(true);
    return <Calendar {...args} banner={bannerVisible ? <div className="relative flex items-center rounded-lg bg-gray-100 px-4 py-3">
              <SpeakerColored size={26} className="mr-5 shrink-0" />
              <VStack gap="none">
                <Text typography="subtitle-16-bold" textColor="gray-700">
                  새 알림
                </Text>
                <Text typography="body-14-medium" textColor="gray-400">
                  2학기 학사일정이 업데이트되었습니다.
                </Text>
              </VStack>
              <button type="button" onClick={() => setBannerVisible(false)} aria-label="배너 닫기" className="absolute top-3 right-4 shrink-0 cursor-pointer hover:opacity-70">
                <Close size={20} color="gray-400" />
              </button>
            </div> : undefined} />;
  },
  parameters: {
    docs: {
      description: {
        story: 'banner로 헤더와 달력 그리드 사이에 영역을 넣는 예시입니다. 공지 배너, 안내문 등 서비스에서 필요한 내용을 자유롭게 넣을 수 있습니다.'
      }
    }
  }
}`,...(Q=(J=y.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var X,Y,$;C.parameters={...C.parameters,docs:{...(X=C.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    ...Default_Responsive.args,
    className: 'border-none'
  },
  render: args => {
    const [month, setMonth] = useState(args.defaultMonth ?? new Date());
    return (
      // 홈화면 스크롤 컨테이너
      <div className="h-140 overflow-y-auto rounded-lg border border-gray-100">
        {/* 이 컨테이너가 sticky의 containing block이 되므로,
            캘린더를 지나 아래 섹션까지 스크롤해도 헤더가 상단에 남는다. */}
        <div className="mx-auto max-w-300">
          <div className="z-sticky sticky top-0 bg-white md:static">
            <Calendar.Nav month={month} onMonthChange={setMonth} headerAction={<div className="md:hidden">
                  <button onClick={fn()} className="relative cursor-pointer hover:opacity-70">
                    <Bell color="gray-400" size={20} />
                    <span className="absolute -top-0.5 -right-0.5 size-1.25 rounded-full bg-red-400" />
                  </button>
                </div>} />
          </div>

          <Calendar {...args} hideHeader month={month} onMonthChange={setMonth} />

          <div className="m-4 h-45 rounded-lg bg-gray-50" />
        </div>
      </div>
    );
  },
  parameters: {
    viewport: {
      options: {
        mobile: {
          name: 'Mobile (375px)',
          styles: {
            width: '375px',
            height: '720px'
          },
          type: 'mobile'
        }
      }
    },
    docs: {
      description: {
        story: '홈화면처럼 캘린더 아래에 다른 컴포넌트가 이어지고, 월 표시 헤더가 상단에 계속 고정되어야 하는 경우입니다. Calendar에 \`hideHeader\`를 주고 \`Calendar.Nav\`를 홈화면 컨테이너의 직계 자식으로 올린 뒤 sticky를 걸면, 캘린더 영역을 지나 아래 섹션까지 스크롤해도 헤더가 남습니다. 월 상태는 \`month\`/\`onMonthChange\`로 Nav와 Calendar가 공유합니다. \`md:static\`이 걸려 있어 **768px 미만에서만 고정**되며, 그 이상에서는 일반 헤더처럼 함께 스크롤됩니다 — 확인을 위해 모바일 뷰포트로 열립니다.'
      }
    }
  },
  globals: {
    viewport: {
      value: 'mobile'
    }
  }
}`,...($=(Y=C.parameters)==null?void 0:Y.docs)==null?void 0:$.source}}};const je=["Default_Responsive","Fixed_SM","Fixed_MD","WithDateEvents","Interactive_Range_Selection","MoveMonth","WithHeaderAction","WithBanner","WithStickyHeader"];export{o as Default_Responsive,h as Fixed_MD,u as Fixed_SM,v as Interactive_Range_Selection,D as MoveMonth,y as WithBanner,g as WithDateEvents,x as WithHeaderAction,C as WithStickyHeader,je as __namedExportsOrder,ke as default};
