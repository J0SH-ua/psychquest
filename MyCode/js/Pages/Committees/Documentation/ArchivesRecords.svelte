<script>
  import Layout from "@/Components/Layout.svelte";
  import * as data from "@/../datas.js";
  import * as img from "@/../imagedata.js";
  import {dark} from "@/../theme.js";
  import Committees_Template from "@/Org_Template/Committees_Template.svelte";
</script>

<Committees_Template
  isActiveSub="Archives & Records"
  isActive="Committees"
  TeamImage = "ArchivesRecords_Team"
  OrgType="Media and Documentation"
  OrgTitle="Archives & Records Committee"
  OrgAcronym="AR"
  OrgTagline="Documenting organizational history for future reference and learning."
  OrgHero="ArchivesRecords_HeroLogo"
  OrgLogo="ArchivesRecords_svg"
  DarkOrgLogo="dark_ArchivesRecords_svg"
  OrgFbLink="https://web.facebook.com/profile.php?id=61565533234421"
  OrgEmail="ccs_spc@lspu.edu.ph"
  OrgCharacter="ch_archivesrecords"
  OrgTeam="orgCommittees"
  OrgIntro="We’re OCTA’s Archives & Records Committee, the team that documents organizational history, keeps records, and preserves knowledge for the College of Computer Studies, LSPU – San Pablo City"
></Committees_Template>
