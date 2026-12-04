<script>
  import Layout from "@/Components/Layout.svelte";
  import * as data from "@/../datas.js";
  import * as img from "@/../imagedata.js";
  import {dark} from "@/../theme.js";
  import Committees_Template from "@/Org_Template/Committees_Template.svelte";
</script>

<Committees_Template
  isActiveSub="Training & Development"
  isActive="Committees"
  TeamImage = "Td_Team"
  OrgType="Academic and Research"
  OrgTitle="Training & Development Committee"
  OrgAcronym="TD"
  OrgTagline="Equipping members with the skills and knowledge to excel"
  OrgHero="Td_HeroLogo"
  OrgLogo="Td_svg"
  DarkOrgLogo="dark_Td_svg"
  OrgFbLink="https://web.facebook.com/profile.php?id=61565533234421"
  OrgEmail="ccs_spc@lspu.edu.ph"
  OrgCharacter="ch_td"
  OrgTeam="orgCommittees"
  OrgIntro="We’re OCTA’s Training & Development Committee, the team that organizes workshops, and seminars to enhance the skills and knowledge of students in the College of Computer Studies, LSPU – San Pablo City."
></Committees_Template>
