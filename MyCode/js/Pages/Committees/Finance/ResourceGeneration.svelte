<script>
  import Layout from "@/Components/Layout.svelte";
  import * as data from "@/../datas.js";
  import * as img from "@/../imagedata.js";
  import {dark} from "@/../theme.js";
  import Committees_Template from "@/Org_Template/Committees_Template.svelte";
</script>

<Committees_Template
  isActiveSub="Resource Generation"
  isActive="Committees"
  TeamImage = "ResourceGeneration_Team"
  OrgType="Finance and Audit"
  OrgTitle="Resource Generation Committee"
  OrgAcronym="RG"
  OrgTagline="Innovating ways to generate resources and ensure sustainability."
  OrgHero="ResourceGeneration_HeroLogo"
  OrgLogo="ResourceGeneration_svg"
  DarkOrgLogo="dark_ResourceGeneration_svg"
  OrgFbLink="https://web.facebook.com/profile.php?id=61565533234421"
  OrgEmail="ccs_spc@lspu.edu.ph"
  OrgCharacter="ch_resourcegeneration"
  OrgTeam="orgCommittees"
  OrgIntro="We’re OCTA’s Resource Generation Committee, the team that innovates and find ways to raise funds and ensure sustainability for the College of Computer Studies, LSPU – San Pablo City."
></Committees_Template>

