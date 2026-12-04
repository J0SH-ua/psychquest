<script>
  import Layout from "@/Components/Layout.svelte";
  import * as data from "@/../datas.js";
  import * as img from "@/../imagedata.js";
  import {dark} from "@/../theme.js";
  import Committees_Template from "@/Org_Template/Committees_Template.svelte";
</script>

<Committees_Template
  isActiveSub="Specializations"
  isActive="Committees"
  TeamImage = "Specializations_Team"
  OrgType="Academic and Research"
  OrgTitle="Specialization Committee"
  OrgAcronym="Specialization"
  OrgTagline="Guiding members to grow expertise and become leaders in their fields"
  OrgHero="Specializations_HeroLogo"
  OrgLogo="Specializations_svg"
  DarkOrgLogo="dark_Specializations_svg"
  OrgFbLink="https://web.facebook.com/profile.php?id=61565533234421"
  OrgEmail="ccs_spc@lspu.edu.ph"
  OrgCharacter="ch_specializations"
  OrgTeam="orgCommittees"
  OrgIntro="We’re OCTA’s Specialization Committee, the team that focuses on guiding students in exploring their chosen fields through mentorship and collaboration within the College of Computer Studies, LSPU – San Pablo City."
></Committees_Template>
