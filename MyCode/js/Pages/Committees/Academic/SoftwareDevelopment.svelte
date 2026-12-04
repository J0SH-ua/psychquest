<script>
  import Layout from "@/Components/Layout.svelte";
  import * as data from "@/../datas.js";
  import * as img from "@/../imagedata.js";
  import { dark } from "@/../theme.js";
  import Committees_Template from "@/Org_Template/Committees_Template.svelte";
</script>

<Committees_Template
  isActiveSub="Software Development"
  isActive="Committees"
  TeamImage="SDA_Team"
  OrgType="Academic and Research"
  OrgTitle="Software Development Committee"
  OrgAcronym="SDA"
  OrgTagline="Creating innovative software solutions that solve real-world problems"
  OrgHero="Sda_HeroLogo"
  OrgLogo="Sda_svg"
  DarkOrgLogo="dark_Sda_svg"
  OrgFbLink="https://web.facebook.com/profile.php?id=61565533234421"
  OrgEmail="ccs_spc@lspu.edu.ph"
  OrgCharacter="ch_Sda"
  OrgTeam="orgCommittees"
  OrgIntro="We’re OCTA’s Software Development Committee, the team that designs and builds websites, apps, 
 and software solutions for projects in the College of Computer Studies, LSPU – San Pablo City"
></Committees_Template>
