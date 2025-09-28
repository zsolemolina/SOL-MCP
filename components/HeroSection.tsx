const img = "http://localhost:3845/assets/6347f15d1b5a7e9e90b8c81a53786700bc84e4dc.png";
const imgPlaceholderImage = "http://localhost:3845/assets/71e85c561445ac24e113d4c8b0908a94e8bd8a83.png";
const img1 = "http://localhost:3845/assets/389d48c3df5ee8b67ef377543c9b31f0e430e2a6.png";
const img2 = "http://localhost:3845/assets/b129c1e4400beb9fdfdc78748ddc9d512af3b7c9.png";
const img3 = "http://localhost:3845/assets/9d0af5c25260d75b09fd283e83c6ee7e5dc866aa.png";
const img4 = "http://localhost:3845/assets/65be568fc2c1207c7799d895e6d7cb113b985966.png";
const img5 = "http://localhost:3845/assets/3a264f8022716df36544a244e6f1bb21942fcc9a.png";
const img6 = "http://localhost:3845/assets/2d2e08495de5330e7f7ab3f1409b3a4330185265.png";
const imgUnion = "http://localhost:3845/assets/e837c69ed7ef0b1d450c2e49edc1a2959e901d61.svg";
const imgTeam = "http://localhost:3845/assets/8247af7a64719a1e007b131105a7d908a8e1eb13.svg";
const img7 = "http://localhost:3845/assets/1aa84f301e6197301114fe561ff4c2114e9da422.svg";
const imgCursor = "http://localhost:3845/assets/d43d29e3b8649633b68aa2def71ba8aad4b125ea.svg";
const imgCursor1 = "http://localhost:3845/assets/39a100bcc346de831097ab968769fa1d89f59f57.svg";
const imgDawn = "http://localhost:3845/assets/ce8805500332dcc6973fac78a950265d3ce5e9a2.svg";

interface AthenaIconSearchSizesProps {
  size?: "56" | "44" | "32" | "24" | "16" | "12";
  state?: "Default" | "Hover" | "Selected";
}

function AthenaIconSearchSizes({ size = "56", state = "Default" }: AthenaIconSearchSizesProps) {
  if (size === "24" && state === "Default") {
    return (
      <div className="relative size-full" data-name="size=24, State=Default" data-node-id="11:301">
        <div className="absolute inset-[8.33%]" data-name="Union" data-node-id="11:302">
          <img alt="" className="block max-w-none size-full" src={imgUnion} />
        </div>
      </div>
    );
  }
}

interface AthenaToggleTripleProps {
  active?: "center" | "left" | "right";
  state?: "default" | "focus left" | "focus center" | "focus right";
}

function AthenaToggleTriple({ active = "center", state = "default" }: AthenaToggleTripleProps) {
  return (
    <div className="content-stretch flex isolate items-center justify-center relative size-full" data-name="active=center, state=default" data-node-id="11:334">
      <div className="bg-[#fefefe] content-stretch flex items-center relative rounded-[50px] shrink-0 z-[1]" data-name="border" data-node-id="11:335">
        <div aria-hidden="true" className="absolute border border-[#d1d1d1] border-solid inset-[-1px] pointer-events-none rounded-[51px]" />
        <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative rounded-[50px] shrink-0" data-name="focusA" data-node-id="11:336">
          <div className="box-border content-stretch flex flex-col gap-[10px] items-center justify-center px-[8px] py-[4px] relative rounded-[50px] shrink-0" data-name="A" data-node-id="11:337">
            <div className="flex flex-col font-nunito font-bold font-bold justify-center leading-[0] relative shrink-0 text-[#0e0e0e] text-[12px] text-center text-nowrap" data-node-id="I11:337;1697:11779">
              <p className="leading-[16px] whitespace-pre">A</p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative rounded-[50px] shrink-0" data-name="focusB" data-node-id="11:338">
          <div className="bg-[#7858ff] box-border content-stretch flex flex-col gap-[10px] items-center justify-center px-[8px] py-[4px] relative rounded-[50px] shrink-0" data-name="B" data-node-id="11:339">
            <div aria-hidden="true" className="absolute border border-[#fefefe] border-solid inset-0 pointer-events-none rounded-[50px]" />
            <div className="flex flex-col font-nunito font-bold font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-nowrap text-white" data-node-id="I11:339;1697:11926">
              <p className="leading-[16px] whitespace-pre">B</p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative rounded-[50px] shrink-0" data-name="focusC" data-node-id="11:340">
          <div className="box-border content-stretch flex flex-col gap-[10px] items-center justify-center px-[8px] py-[4px] relative rounded-[50px] shrink-0" data-name="C" data-node-id="11:341">
            <div className="flex flex-col font-nunito font-bold font-bold justify-center leading-[0] relative shrink-0 text-[#0e0e0e] text-[12px] text-center text-nowrap" data-node-id="I11:341;1697:11928">
              <p className="leading-[16px] whitespace-pre">C</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[80px] items-start justify-center pb-[112px] pt-[40px] px-[96px] relative size-full" data-name="Hero section" data-node-id="11:2307">
      <div className="content-stretch flex gap-[10px] h-[92px] items-center justify-center relative shrink-0 w-[1248px]" data-name="Athena-header" data-node-id="11:2308">
        <div className="basis-0 box-border content-stretch flex grow h-[100px] items-center justify-between min-h-px min-w-px overflow-clip px-[32px] py-[24px] relative rounded-[24px] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.08)] shrink-0" data-name="Header" data-node-id="I11:2308;1268:1183">
          <div className="absolute bg-[#fefefe] inset-0 opacity-90" data-name="background 90%" data-node-id="I11:2308;2151:478" />
          <div className="h-[35.333px] relative shrink-0 w-[155px]" data-name="shehub-logo" data-node-id="I11:2308;1268:1201">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute left-0 max-w-none size-full top-0" src={img} />
            </div>
          </div>
          <div className="content-stretch flex items-start relative shrink-0" data-name="Athena-navigation-menu" data-node-id="I11:2308;1268:1206">
            <div className="content-stretch flex gap-[32px] items-center relative shrink-0" data-name="navigation menu property(do not edit)" data-node-id="I11:2308;1268:1206;1305:4662">
              <button className="box-border content-stretch cursor-pointer flex gap-[4px] items-center justify-center min-h-[44px] min-w-[44px] overflow-visible p-0 relative shrink-0" data-name="Link" data-node-id="I11:2308;1268:1206;1305:4662;1151:2521">
                <div className="basis-0 font-nunito font-normal grow leading-[0] min-h-px min-w-px relative shrink-0 text-[#0e0e0e] text-[18px]" data-node-id="I11:2308;1268:1206;1305:4662;1151:2522">
                  <p className="leading-[24px]">Collaborators</p>
                </div>
              </button>
              <div className="content-stretch flex gap-[4px] items-center justify-center min-h-[44px] min-w-[44px] relative shrink-0" data-name="Link" data-node-id="I11:2308;1268:1206;1305:4662;1151:2523">
                <div className="basis-0 font-nunito font-normal grow leading-[0] min-h-px min-w-px relative shrink-0 text-[#0e0e0e] text-[18px]" data-node-id="I11:2308;1268:1206;1305:4662;1151:2524">
                  <p className="leading-[24px]">Mentors</p>
                </div>
              </div>
              <div className="content-stretch flex gap-[4px] items-center justify-center min-h-[44px] min-w-[44px] relative shrink-0" data-name="Link" data-node-id="I11:2308;1268:1206;1305:4662;1151:2525">
                <div className="basis-0 font-nunito font-normal grow leading-[0] min-h-px min-w-px relative shrink-0 text-[#0e0e0e] text-[18px]" data-node-id="I11:2308;1268:1206;1305:4662;1151:2526">
                  <p className="leading-[24px]">About</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-center justify-center min-h-[44px] min-w-[44px] relative shrink-0" data-name="Link" data-node-id="I11:2308;1268:1206;1305:4662;1151:2527">
                <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0" data-name="Nav Link Dropdown" data-node-id="I11:2308;1268:1206;1305:4662;1151:2528">
                  <div className="font-nunito font-normal leading-[0] relative shrink-0 text-[#0e0e0e] text-[18px] text-nowrap" data-node-id="I11:2308;1268:1206;1305:4662;1151:2529">
                    <p className="leading-[24px] whitespace-pre">Partners</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-center justify-center min-h-[44px] min-w-[44px] relative shrink-0" data-name="Link" data-node-id="I11:2308;1268:1206;1305:4662;1151:2536">
                <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0" data-name="Nav Link Dropdown" data-node-id="I11:2308;1268:1206;1305:4662;1151:2537">
                  <div className="font-nunito font-normal leading-[0] relative shrink-0 text-[#0e0e0e] text-[18px] text-nowrap" data-node-id="I11:2308;1268:1206;1305:4662;1151:2538">
                    <p className="leading-[24px] whitespace-pre">Contact</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-name="Selector + CTA" data-node-id="I11:2308;1268:1244">
            <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0 size-[44px]" data-node-id="I11:2308;2267:507">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="athena-icon-search-sizes" data-node-id="I11:2308;2267:482">
                <AthenaIconSearchSizes size="24" />
              </div>
            </div>
            <div className="content-stretch flex isolate items-center justify-center min-h-[44px] min-w-[44px] relative shrink-0" data-name="Athena-toggle-triple" data-node-id="I11:2308;1420:2515">
              <AthenaToggleTriple />
            </div>
            <div className="content-stretch flex flex-col items-center justify-center min-h-[44px] min-w-[44px] relative rounded-[50px] shrink-0" data-name="Athena-button" data-node-id="I11:2308;1683:4113">
              <div className="bg-gradient-to-r box-border content-stretch flex from-[#f76702] gap-[12px] h-[40px] items-center justify-center min-w-[44px] px-[24px] py-[12px] relative rounded-[50px] shrink-0 to-[#7859ff] via-50% via-[#e81a60] w-full" data-name="button property (do not edit)" data-node-id="I11:2308;1683:4113;2547:3102">
                <div className="font-nunito font-bold font-bold leading-[0] relative shrink-0 text-[18px] text-nowrap text-white" data-node-id="I11:2308;1683:4113;2547:3104">
                  <p className="leading-[24px] whitespace-pre">Join the waitlist</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[80px] items-center relative shrink-0 w-full" data-name="Content" data-node-id="11:2309">
        <div className="flex flex-row items-center self-stretch">
          <div className="content-stretch flex flex-col gap-[48px] h-full items-start justify-center overflow-clip relative shrink-0 w-[592px]" data-name="Container" data-node-id="11:2310">
            <div className="font-bold font-sans leading-[0] not-italic relative shrink-0 text-[#0e0e0e] text-[18px] w-full" data-node-id="11:2311">
              <p className="leading-[24px]">Join SheHub as a collaborator</p>
            </div>
            <div className="content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-name="Component" data-node-id="11:2312">
              <div className="basis-0 content-stretch flex flex-col gap-[64px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Column" data-node-id="11:2313">
                <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full" data-node-id="11:2314">
                  <div className="content-stretch flex flex-col gap-[48px] items-start leading-[0] relative shrink-0 w-full" data-name="Content" data-node-id="11:2315">
                    <div className="font-bold font-sans font-bold font-sans font-bold leading-[72px] not-italic relative shrink-0 text-[0px] text-[60px] text-black w-full" data-node-id="11:2316" style={{ fontVariationSettings: "'wdth' 100" }}>
                      <p className="mb-0">
                        <span className="text-[#0e0e0e]">Real tech experience for women in</span>{" "}
                      </p>
                      <p className="bg-clip-text bg-gradient-to-r from-[#f76702] to-[#7859ff] via-50% via-[#e81a60]" style={{ WebkitTextFillColor: "transparent" }}>
                        development
                      </p>
                    </div>
                    <div className="font-nunito font-normal relative shrink-0 text-[#0e0e0e] text-[20px] w-full" data-node-id="11:2317">
                      <p className="leading-[32px]">SheHub connects early-career talent and experienced mentors to work on real-world, collaborative projects that are built and shipped — just like in a tech company.</p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Actions" data-node-id="11:2318">
                    <div className="content-stretch flex flex-col items-center justify-center min-h-[44px] min-w-[44px] relative rounded-[50px] shrink-0" data-name="Athena-button" data-node-id="11:2319">
                      <div className="bg-[#7858ff] box-border content-stretch flex gap-[12px] h-[48px] items-center justify-center min-w-[44px] px-[24px] py-[12px] relative rounded-[50px] shrink-0 w-full" data-name="button property (do not edit)" data-node-id="I11:2319;1683:6418">
                        <div className="font-nunito font-normal leading-[0] relative shrink-0 text-[18px] text-nowrap text-white" data-node-id="I11:2319;1683:6420">
                          <p className="leading-[24px] whitespace-pre">Join a real project</p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-center justify-center min-h-[44px] min-w-[44px] relative rounded-[50px] shrink-0" data-name="Athena-button" data-node-id="11:2320">
                      <div className="bg-[#fefefe] box-border content-stretch flex gap-[12px] h-[48px] items-center justify-center min-w-[44px] px-[24px] py-[12px] relative rounded-[50px] shrink-0 w-full" data-name="button property (do not edit)" data-node-id="I11:2320;1683:6542">
                        <div aria-hidden="true" className="absolute border border-[#7858ff] border-solid inset-0 pointer-events-none rounded-[50px]" />
                        <div className="font-nunito font-normal leading-[0] relative shrink-0 text-[#0e0e0e] text-[18px] text-nowrap" data-node-id="I11:2320;1683:6544">
                          <p className="leading-[24px] whitespace-pre">Mentor a team</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="h-[638px] relative shrink-0 w-[584px]" data-name="Image container" data-node-id="11:2321">
          <div className="absolute left-[14px] size-[227px] top-[259px]" data-name="Team" data-node-id="11:2322">
            <img alt="" className="block max-w-none size-full" src={imgTeam} />
          </div>
          <div className="absolute inset-[78px_91px_99px_136px] rounded-bl-[8px] rounded-br-[120px] rounded-tl-[120px] rounded-tr-[120px] shadow-[0px_4px_16px_0px_rgba(14,14,14,0.08)]" data-name="Placeholder Image" data-node-id="11:2323">
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-bl-[8px] rounded-br-[120px] rounded-tl-[120px] rounded-tr-[120px] size-full" src={imgPlaceholderImage} />
          </div>
          <div className="absolute bg-[rgba(254,254,254,0.9)] box-border content-stretch flex flex-col gap-[16px] items-start justify-end left-[7px] px-[32px] py-[24px] rounded-bl-[40px] rounded-br-[4px] rounded-tl-[40px] rounded-tr-[40px] shadow-[0px_4px_16px_0px_rgba(14,14,14,0.08)] top-[65px] w-[180px]" data-node-id="11:2324">
            <div className="box-border content-stretch flex items-center pl-0 pr-[8px] py-0 relative shrink-0" data-name="athena-avatar-group" data-node-id="11:2325">
              <div className="mr-[-8px] relative rounded-[200px] shrink-0 size-[24px]" data-name="Athena-avatar" data-node-id="I11:2325;1525:2749">
                <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[200px] size-full" src={img1} />
                <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-[-2px] pointer-events-none rounded-[202px]" />
              </div>
              <div className="mr-[-8px] relative rounded-[200px] shrink-0 size-[24px]" data-name="Athena-avatar" data-node-id="I11:2325;1525:2774">
                <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[200px] size-full" src={img2} />
                <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-[-2px] pointer-events-none rounded-[202px]" />
              </div>
              <div className="mr-[-8px] relative rounded-[200px] shrink-0 size-[24px]" data-name="Athena-avatar" data-node-id="I11:2325;1525:2775">
                <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[200px] size-full" src={img3} />
                <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-[-2px] pointer-events-none rounded-[202px]" />
              </div>
              <div className="mr-[-8px] relative rounded-[200px] shrink-0 size-[24px]" data-name="Athena-avatar" data-node-id="I11:2325;1525:2776">
                <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[200px] size-full" src={img4} />
                <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-[-2px] pointer-events-none rounded-[202px]" />
              </div>
              <div className="mr-[-8px] relative rounded-[200px] shrink-0 size-[24px]" data-name="Athena-avatar" data-node-id="I11:2325;1525:2777">
                <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[200px] size-full" src={img5} />
                <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-[-2px] pointer-events-none rounded-[202px]" />
              </div>
            </div>
            <div className="content-stretch flex flex-col h-[60px] items-start justify-center leading-[0] relative shrink-0 text-[#0e0e0e] text-nowrap" data-name="List Item" data-node-id="11:2326">
              <div className="font-bold font-sans not-italic relative shrink-0 text-[30px]" data-node-id="11:2327">
                <p className="leading-[36px] text-nowrap whitespace-pre">3+</p>
              </div>
              <div className="font-nunito font-bold font-bold relative shrink-0 text-[16px]" data-node-id="11:2328">
                <p className="leading-[24px] text-nowrap whitespace-pre">active teams</p>
              </div>
            </div>
          </div>
          <div className="absolute bg-[rgba(254,254,254,0.9)] box-border content-stretch flex flex-col gap-[8px] items-start justify-end left-[351px] px-[32px] py-[24px] rounded-bl-[40px] rounded-br-[40px] rounded-tl-[4px] rounded-tr-[40px] shadow-[0px_4px_16px_0px_rgba(14,14,14,0.08)] top-[457px]" data-node-id="11:2329">
            <div className="overflow-clip relative shrink-0 size-[32px]" data-name="Athena-icon-rocket-sizes" data-node-id="11:2330">
              <div className="absolute inset-[4.17%_4.17%_6.25%_6.25%]" data-name="Union" data-node-id="I11:2330;1810:8357">
                <img alt="" className="block max-w-none size-full" src={img7} />
              </div>
            </div>
            <div className="content-stretch flex flex-col h-[60px] items-start justify-center leading-[0] relative shrink-0 text-[#0e0e0e] text-nowrap" data-name="List Item" data-node-id="11:2331">
              <div className="font-bold font-sans not-italic relative shrink-0 text-[30px]" data-node-id="11:2332">
                <p className="leading-[36px] text-nowrap whitespace-pre">760+</p>
              </div>
              <div className="font-nunito font-bold font-bold relative shrink-0 text-[16px]" data-node-id="11:2333">
                <p className="leading-[24px] text-nowrap whitespace-pre">hours in real projects</p>
              </div>
            </div>
          </div>
          <div className="absolute contents left-[448px] top-[253px]" data-node-id="11:2334">
            <div className="absolute left-[448px] size-[26px] top-[253px]" data-name="Cursor" data-node-id="11:2335">
              <div className="absolute bottom-[-21.38%] left-0 right-[-17.68%] top-0">
                <img alt="" className="block max-w-none size-full" src={imgCursor} />
              </div>
            </div>
            <div className="absolute bg-[#f83c85] box-border content-stretch flex gap-[8px] items-start left-[474px] px-[16px] py-[8px] rounded-[8px] top-[279px]" data-name="Comment" data-node-id="11:2337">
              <div aria-hidden="true" className="absolute border-2 border-[#dd2590] border-solid inset-0 pointer-events-none rounded-[8px]" />
              <div className="font-inter font-medium font-medium leading-[0] not-italic relative shrink-0 text-[16px] text-nowrap text-white" data-node-id="11:2338">
                <p className="leading-[24px] whitespace-pre">Mentor</p>
              </div>
            </div>
          </div>
          <div className="absolute contents left-[60px] top-[526px]" data-node-id="11:2339">
            <div className="absolute flex items-center justify-center left-[187px] size-[26px] top-[526px]">
              <div className="flex-none rotate-[180deg] scale-y-[-100%]">
                <div className="relative size-[26px]" data-name="Cursor" data-node-id="11:2340">
                  <div className="absolute bottom-[-21.38%] left-0 right-[-17.68%] top-0">
                    <img alt="" className="block max-w-none size-full" src={imgCursor1} />
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute flex items-center justify-center left-[60px] top-[552px]">
              <div className="flex-none rotate-[180deg] scale-y-[-100%]">
                <div className="bg-[#f76702] box-border content-stretch flex gap-[8px] items-start px-[16px] py-[8px] relative rounded-[8px]" data-name="Comment" data-node-id="11:2342">
                  <div aria-hidden="true" className="absolute border-2 border-[#ffecd0] border-solid inset-0 pointer-events-none rounded-[8px]" />
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="flex-none rotate-[180deg] scale-y-[-100%]">
                      <div className="font-inter font-medium font-medium leading-[0] not-italic relative text-[16px] text-nowrap text-white" data-node-id="11:2343">
                        <p className="leading-[24px] whitespace-pre">Collaborator</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute left-[434px] size-[86px] top-[53px]" data-name="Dawn" data-node-id="11:2344">
            <img alt="" className="block max-w-none size-full" src={imgDawn} />
          </div>
        </div>
      </div>
    </div>
  );
}