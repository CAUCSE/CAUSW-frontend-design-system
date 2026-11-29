import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{f as Ee,w as V,u as k,e as O}from"./index-BYKaB_il.js";import{r as i}from"./iframe-Bv447dfL.js";import{t as Te}from"./index-Ca4j9_td.js";import{I as je,M as B,D as Ne}from"./types-2sDnptjW.js";import{u as Se,F as E}from"./Field-K2Z9kHgj.js";import{D as T}from"./Dropdown-Bw0jGmME.js";import{T as ke}from"./Text-BVNNBXXU.js";import{f as Oe,C as Be}from"./Calendar-NPnygOBX.js";import{m as Ie}from"./mergeStyles-Dw1fI3XI.js";import{D as j}from"./Dialog-BNBXNduj.js";import{C as Fe}from"./CTAButton-CcolAb1n.js";import"./preload-helper-Dp1pzeXC.js";import"./colors-B5_xS8Kn.js";import"./index-VY7YSJQ2.js";import"./index-_hbriTFX.js";import"./index-CNPchKBO.js";import"./index-ckrojrHL.js";import"./index-fXFPYbVB.js";import"./index-C5nHD4lE.js";import"./index-BvaS8aGs.js";import"./index-Ck8xV5aE.js";import"./Box-oC7Ifo37.js";import"./Grid-EDQc8QGK.js";import"./Flex-K9Br-lyY.js";import"./converter-Cub1Z0Tz.js";import"./Primitive-CsuPWwJq.js";const ee=({size:a=Ne,active:s=!1,color:r,title:t,...u})=>{const c=r?je[r]:s?B.active:B.inactive;return e.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 20 20",width:a,height:a,fill:c,color:c,"aria-hidden":t?void 0:!0,"aria-label":t,role:t?"img":void 0,...u,children:[t&&e.jsx("title",{children:t}),e.jsx("path",{d:"M18 10V16.2222C18 16.6937 17.8127 17.1459 17.4793 17.4793C17.1459 17.8127 16.6937 18 16.2222 18H3.77778C3.30628 18 2.8541 17.8127 2.5207 17.4793C2.1873 17.1459 2 16.6937 2 16.2222V10H18ZM13.5556 2C13.7913 2 14.0174 2.09365 14.1841 2.26035C14.3508 2.42705 14.4444 2.65314 14.4444 2.88889V3.77778H16.2222C16.6937 3.77778 17.1459 3.96508 17.4793 4.29848C17.8127 4.63187 18 5.08406 18 5.55556V8.22222H2V5.55556C2 5.08406 2.1873 4.63187 2.5207 4.29848C2.8541 3.96508 3.30628 3.77778 3.77778 3.77778H5.55556V2.88889C5.55556 2.65314 5.64921 2.42705 5.81591 2.26035C5.9826 2.09365 6.2087 2 6.44444 2C6.68019 2 6.90628 2.09365 7.07298 2.26035C7.23968 2.42705 7.33333 2.65314 7.33333 2.88889V3.77778H12.6667V2.88889C12.6667 2.65314 12.7603 2.42705 12.927 2.26035C13.0937 2.09365 13.3198 2 13.5556 2Z"})]})};ee.displayName="CalendarIcon";const Me=Te({slots:{trigger:"flex w-full cursor-pointer items-center justify-between gap-2 rounded-md px-[1rem] py-[0.9375rem] text-left transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-gray-600",icon:"flex-shrink-0",content:"divide-y-0 p-0 overflow-auto overscroll-contain max-h-[var(--radix-dropdown-menu-content-available-height)] max-w-[calc(100vw-2rem)]"},variants:{variant:{gray:{trigger:"bg-gray-100"},white:{trigger:"bg-white"}},error:{true:{trigger:"ring-2 ring-red-400 focus:ring-red-400"},false:{}},disabled:{true:{trigger:"cursor-not-allowed opacity-50"},false:{}}},defaultVariants:{variant:"white",error:!1,disabled:!1}}),Pe=a=>a instanceof Date&&!Number.isNaN(a.getTime()),d=({id:a,className:s,error:r,value:t,defaultValue:u,onValueChange:c,placeholder:ae="날짜를 선택하세요",dateFormat:te="yyyy.MM.dd",variant:re="white",disabled:ne,type:se,contentClassName:oe,contentZIndex:ie="popover",calendarProps:m,...le})=>{const n=Se(),ce=i.useId(),x=i.useRef(null),[de,ue]=i.useState(null),[me,N]=i.useState(!1),[pe,ge]=i.useState(0),[fe,De]=i.useState(u),S=t!==void 0,ye=a??(n==null?void 0:n.id)??ce,b=ne??(n==null?void 0:n.disabled)??!1,he=r??(n==null?void 0:n.error)??!1,p=S?t:fe,g=Pe(p),{trigger:Ce,icon:ve,content:we}=Me({variant:re,disabled:b,error:he}),xe=g?Oe(p,te):ae;i.useEffect(()=>{var l;const o=(l=x.current)==null?void 0:l.closest('[role="dialog"]');ue(o instanceof HTMLElement?o:null)},[]);const be=o=>{b||(N(o),o&&ge(l=>l+1))},Ve=o=>{var l;S||De(o),c==null||c(o),N(!1),(l=x.current)==null||l.blur()};return e.jsxs(T,{modal:!1,open:me,onOpenChange:be,children:[e.jsx(T.Trigger,{asChild:!0,children:e.jsxs("button",{ref:x,id:ye,type:se??"button",disabled:b,className:Ce({className:s}),...le,children:[e.jsx(ke,{typography:"body-16-regular",textColor:g?"gray-700":"gray-400",children:xe}),e.jsx(ee,{size:20,color:"gray-400",className:ve(),"aria-hidden":"true"})]})}),e.jsx(T.Content,{align:"start",sideOffset:8,collisionPadding:16,avoidCollisions:!0,sticky:"always",zIndex:ie,portalContainer:de,className:we({className:oe}),children:e.jsx(Be,{defaultMonth:g?p:new Date,selectedStartDate:g?p:void 0,showToday:!1,size:"sm",enableHover:!0,onDateClick:Ve,...m,className:Ie("border-none",m==null?void 0:m.className)},pe)})]})};d.displayName="DatePicker";d.__docgenInfo={description:"",methods:[],displayName:"DatePicker",props:{variant:{required:!1,tsType:{name:"VariantProps['variant']",raw:"DatePickerVariants['variant']"},description:"",defaultValue:{value:"'white'",computed:!1}},error:{required:!1,tsType:{name:"boolean"},description:""},value:{required:!1,tsType:{name:"Date"},description:""},defaultValue:{required:!1,tsType:{name:"Date"},description:""},onValueChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(date: Date) => void",signature:{arguments:[{type:{name:"Date"},name:"date"}],return:{name:"void"}}},description:""},placeholder:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'날짜를 선택하세요'",computed:!1}},dateFormat:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'yyyy.MM.dd'",computed:!1}},contentClassName:{required:!1,tsType:{name:"string"},description:""},contentZIndex:{required:!1,tsType:{name:"VariantProps['zIndex']",raw:"DropdownVariants['zIndex']"},description:"",defaultValue:{value:"'popover'",computed:!1}},calendarProps:{required:!1,tsType:{name:"Omit",elements:[{name:"CalendarProps"},{name:"union",raw:`| 'defaultMonth'
| 'selectedStartDate'
| 'selectedEndDate'
| 'onDateClick'
| 'onOpenDateEvents'`,elements:[{name:"literal",value:"'defaultMonth'"},{name:"literal",value:"'selectedStartDate'"},{name:"literal",value:"'selectedEndDate'"},{name:"literal",value:"'onDateClick'"},{name:"literal",value:"'onOpenDateEvents'"}]}],raw:`Omit<
  CalendarProps,
  | 'defaultMonth'
  | 'selectedStartDate'
  | 'selectedEndDate'
  | 'onDateClick'
  | 'onOpenDateEvents'
>`},description:""}},composes:["Omit"]};const da={title:"Components/DatePicker",component:d,parameters:{layout:"centered"},tags:["autodocs"],args:{className:"w-[22rem]",placeholder:"날짜를 선택하세요"}},f={},D={args:{defaultValue:new Date(2026,1,7),onValueChange:Ee()},play:async({args:a,canvasElement:s})=>{const r=V(s);await k.click(r.getByRole("button",{name:"2026.02.07"}));const u=await V(s.ownerDocument.body).findByRole("menu");await k.click(V(u).getByText("8",{exact:!0})),await O(a.onValueChange).toHaveBeenCalledWith(new Date(2026,1,8)),await O(r.getByRole("button",{name:"2026.02.08"})).toBeVisible()}},y={render:a=>{const[s,r]=i.useState(new Date(2026,1,7));return e.jsx(d,{...a,value:s,onValueChange:t=>{r(t),console.log(t)}})}},h={args:{disabled:!0,defaultValue:new Date(2026,1,7)}},C={args:{error:!0}},v={render:a=>e.jsxs(E,{error:!0,children:[e.jsx(E.Label,{children:"날짜"}),e.jsx(d,{...a}),e.jsx(E.ErrorDescription,{children:"올바른 날짜를 선택해주세요."})]})},w={render:a=>e.jsxs(j,{children:[e.jsx(j.Trigger,{asChild:!0,children:e.jsx(Fe,{children:"날짜 선택 열기"})}),e.jsx(j.Content,{maxWidth:420,children:e.jsx("div",{className:"space-y-4",children:e.jsx(d,{...a,className:"w-full"})})})]})};var I,F,M;f.parameters={...f.parameters,docs:{...(I=f.parameters)==null?void 0:I.docs,source:{originalSource:"{}",...(M=(F=f.parameters)==null?void 0:F.docs)==null?void 0:M.source}}};var P,R,q;D.parameters={...D.parameters,docs:{...(P=D.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    defaultValue: new Date(2026, 1, 7),
    onValueChange: fn()
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: '2026.02.07'
    }));
    const body = within(canvasElement.ownerDocument.body);
    const calendar = await body.findByRole('menu');
    await userEvent.click(within(calendar).getByText('8', {
      exact: true
    }));
    await expect(args.onValueChange).toHaveBeenCalledWith(new Date(2026, 1, 8));
    await expect(canvas.getByRole('button', {
      name: '2026.02.08'
    })).toBeVisible();
  }
}`,...(q=(R=D.parameters)==null?void 0:R.docs)==null?void 0:q.source}}};var H,W,_;y.parameters={...y.parameters,docs:{...(H=y.parameters)==null?void 0:H.docs,source:{originalSource:`{
  render: args => {
    const [value, setValue] = useState<Date | undefined>(new Date(2026, 1, 7));
    return <DatePicker {...args} value={value} onValueChange={date => {
      setValue(date);
      console.log(date);
    }} />;
  }
}`,...(_=(W=y.parameters)==null?void 0:W.docs)==null?void 0:_.source}}};var L,z,A;h.parameters={...h.parameters,docs:{...(L=h.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    disabled: true,
    defaultValue: new Date(2026, 1, 7)
  }
}`,...(A=(z=h.parameters)==null?void 0:z.docs)==null?void 0:A.source}}};var Z,K,U;C.parameters={...C.parameters,docs:{...(Z=C.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    error: true
  }
}`,...(U=(K=C.parameters)==null?void 0:K.docs)==null?void 0:U.source}}};var G,J,Q;v.parameters={...v.parameters,docs:{...(G=v.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: args => <Field error>
      <Field.Label>날짜</Field.Label>
      <DatePicker {...args} />
      <Field.ErrorDescription>
        올바른 날짜를 선택해주세요.
      </Field.ErrorDescription>
    </Field>
}`,...(Q=(J=v.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var X,Y,$;w.parameters={...w.parameters,docs:{...(X=w.parameters)==null?void 0:X.docs,source:{originalSource:`{
  render: args => <Dialog>
      <Dialog.Trigger asChild>
        <CTAButton>날짜 선택 열기</CTAButton>
      </Dialog.Trigger>
      <Dialog.Content maxWidth={420}>
        <div className="space-y-4">
          <DatePicker {...args} className="w-full" />
        </div>
      </Dialog.Content>
    </Dialog>
}`,...($=(Y=w.parameters)==null?void 0:Y.docs)==null?void 0:$.source}}};const ua=["Default","WithDefaultValue","Controlled","Disabled","Error","WithFieldError","InDialog"];export{y as Controlled,f as Default,h as Disabled,C as Error,w as InDialog,D as WithDefaultValue,v as WithFieldError,ua as __namedExportsOrder,da as default};
