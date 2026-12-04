<script>
  import Layout from "@/Components/Layout.svelte";
  import * as data from "@/../datas.js";
  import * as img from "@/../imagedata.js";
  import { dark } from "@/../theme.js";
  import Committees_Template from "@/Org_Template/Committees_Template.svelte";
</script>

<Committees_Template
  isActiveSub="Cultural Affairs"
  isActive="Committees"
  TeamImage="CulturalAffairs_Team"
  OrgType="Non-Academic Affairs"
  OrgTitle="Cultural Affairs Committee"
  OrgAcronym="CA"
  OrgTagline="Celebrating diversity and inspiring creativity through culture and arts"
  OrgHero="CulturalAffairs_HeroLogo"
  OrgLogo="CulturalAffairs_svg"
  DarkOrgLogo="dark_CulturalAffairs_svg"
  OrgFbLink="https://web.facebook.com/profile.php?id=61565533234421"
  OrgEmail="ccs_spc@lspu.edu.ph"
  OrgCharacter="ch_culturalaffairs"
  OrgTeam="orgCommittees"
  OrgIntro="We’re OCTA’s Cultural Affairs Committee, the team that organizes cultural events, and fosters appreciation for arts and heritage in the College of Computer Studies, LSPU – San Pablo City"
></Committees_Template>
