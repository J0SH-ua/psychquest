<script>
  import Layout from "@/Components/Layout.svelte";
  import * as data from "@/../datas.js";
  import * as img from "@/../imagedata.js";
  import {dark} from "@/../theme.js";
  import Committees_Template from "@/Org_Template/Committees_Template.svelte";
</script>

<Committees_Template
  isActiveSub="Photography"
  isActive="Committees"
  TeamImage ="Photography_Team"
  OrgType="Media and Documentation"
  OrgTitle="Photography Committee"
  OrgAcronym="Photography"
  OrgTagline="Preserving moments and telling stories through powerful images."
  OrgHero="Photography_HeroLogo"
  OrgLogo="Photography_svg"
  DarkOrgLogo="dark_Photography_svg"  
  OrgFbLink="https://web.facebook.com/profile.php?id=61565533234421"
  OrgEmail="ccs_spc@lspu.edu.ph"
  OrgCharacter="ch_photography"
  OrgTeam="orgCommittees"
  OrgIntro="We’re OCTA’s Photography Committee, the team that freezes moments, preserves memories, and tells stories through powerful imagery in the College of Computer Studies, LSPU – San Pablo City"
></Committees_Template>
