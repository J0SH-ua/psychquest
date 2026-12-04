<script>
  import Layout from "@/Components/Layout.svelte";
  import * as data from "@/../datas.js";
  import * as img from "@/../imagedata.js";
  import {dark} from "@/../theme.js";
  import Committees_Template from "@/Org_Template/Committees_Template.svelte";
</script>

<Committees_Template
  isActiveSub="Graphic Design"
  isActive="Committees"
  TeamImage ="GraphicDesign_Team"
  OrgType="Media and Documentation"
  OrgTitle="Graphic Design Committee"
  OrgAcronym="GD"
  OrgTagline="Turning ideas into creative visuals that communicate effectively."
  OrgHero="GraphicDesign_HeroLogo"
  OrgLogo="GraphicDesign_svg"
  DarkOrgLogo="dark_GraphicDesign_svg"
  OrgFbLink="https://web.facebook.com/profile.php?id=61565533234421"
  OrgEmail="ccs_spc@lspu.edu.ph"
  OrgCharacter="ch_graphicdesign"
  OrgTeam="orgCommittees"
  OrgIntro="We’re OCTA’s Graphic Design Committee, the team that turns ideas into visuals, designs materials, share, and brings creativity to life for the College of Computer Studies, LSPU – San Pablo City"
></Committees_Template>

