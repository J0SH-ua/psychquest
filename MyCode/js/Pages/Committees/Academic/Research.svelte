<script>
  import Layout from "@/Components/Layout.svelte";
  import * as data from "@/../datas.js";
  import * as img from "@/../imagedata.js";
  import {dark} from "@/../theme.js";
  import Committees_Template from "@/Org_Template/Committees_Template.svelte";
</script>

<Committees_Template
  isActiveSub="Research"
  isActive="Committees"
  TeamImage = "Research_Team"
  OrgType="Academic and Research"
  OrgTitle="Research Committee"
  OrgAcronym="Research"
  OrgTagline="Creating innovative software solutions that solve real-world problems"
  OrgHero="Research_HeroLogo"
  OrgLogo="Research_svg"
  DarkOrgLogo="dark_Research_svg"
  OrgFbLink="https://web.facebook.com/profile.php?id=61565533234421"
  OrgEmail="ccs_spc@lspu.edu.ph"
  OrgCharacter="ch_research"
  OrgTeam="orgCommittees"
  OrgIntro="We’re OCTA’s Research Committee, the team that explores new ideas, conducts studies, and drives innovation to advance knowledge in the College of Computer Studies, LSPU – San Pablo City."
></Committees_Template>
