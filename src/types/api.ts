export type APISpaceXResponse = {
    count:    number;
    next:     string;
    previous: null;
    results:  Result[];
}

export type Result = {
    id:                                 string;
    url:                                string;
    name:                               string;
    response_mode:                      LocationResponseMode;
    slug:                               string;
    launch_designator:                  null | string;
    status:                             Status;
    last_updated:                       Date;
    net:                                Date;
    net_precision:                      Status | null;
    window_end:                         Date;
    window_start:                       Date;
    image:                              Image;
    infographic:                        null;
    probability:                        number | null;
    weather_concerns:                   null;
    failreason:                         null | string;
    hashtag:                            null;
    launch_service_provider:            LaunchServiceProvider;
    rocket:                             Rocket;
    mission:                            Mission;
    pad:                                Pad;
    webcast_live:                       boolean;
    program:                            Program[];
    orbital_launch_attempt_count:       number;
    location_launch_attempt_count:      number;
    pad_launch_attempt_count:           number;
    agency_launch_attempt_count:        number;
    orbital_launch_attempt_count_year:  number;
    location_launch_attempt_count_year: number;
    pad_launch_attempt_count_year:      number;
    agency_launch_attempt_count_year:   number;
}

export type Image = {
    id:            number;
    name:          string;
    image_url:     string;
    thumbnail_url: string;
    credit:        Credit | null;
    license:       License;
    single_use:    boolean;
    variants:      any[];
}

export enum Credit {
    ContainsModifiedCopernicusSentinelData2020 = "Contains modified Copernicus Sentinel data 2020",
    Nasa = "NASA",
    SpaceX = "SpaceX",
    USArmySpaceAndMissileDefenseCommand = "US Army Space and Missile Defense Command",
}

export type License = {
    id:       number;
    name:     LicenseName;
    priority: number;
    link:     null | string;
}

export enum LicenseName {
    CcByNc20 = "CC BY-NC 2.0",
    CopernicusImageUsePolicy = "Copernicus Image Use Policy",
    DepartmentOfDefenseImageUsePolicy = "Department of Defense Image Use Policy",
    NASAImageAndMediaGuidelines = "NASA Image and Media Guidelines",
    Unknown = "Unknown",
}

export type LaunchServiceProvider = {
    response_mode: LaunchServiceProviderResponseMode;
    id:            number;
    url:           string;
    name:          string;
    abbrev:        string;
    type:          Type;
}

export enum LaunchServiceProviderResponseMode {
    List = "list",
}

export type Type = {
    id:   number;
    name: TypeName;
}

export enum TypeName {
    Commercial = "Commercial",
    Government = "Government",
    HumanSpaceflight = "Human Spaceflight",
    Multinational = "Multinational",
    Planet = "Planet",
}

export type Mission = {
    id:          number;
    name:        string;
    type:        string;
    description: string;
    image:       null;
    orbit:       Status;
    agencies:    MissionAgency[];
    info_urls:   any[];
    vid_urls:    any[];
}

export type MissionAgency = {
    response_mode:                   LocationResponseMode;
    id:                              number;
    url:                             string;
    name:                            string;
    abbrev:                          Credit;
    type:                            Type;
    featured:                        boolean;
    country:                         Country[];
    description:                     string;
    administrator:                   string;
    founding_year:                   number;
    launchers:                       string;
    spacecraft:                      string;
    parent:                          null;
    image:                           Image;
    logo:                            Image;
    social_logo:                     Image;
    total_launch_count:              number;
    consecutive_successful_launches: number;
    successful_launches:             number;
    failed_launches:                 number;
    pending_launches:                number;
    consecutive_successful_landings: number;
    successful_landings:             number;
    failed_landings:                 number;
    attempted_landings:              number;
    successful_landings_spacecraft:  number;
    failed_landings_spacecraft:      number;
    attempted_landings_spacecraft:   number;
    successful_landings_payload:     number;
    failed_landings_payload:         number;
    attempted_landings_payload:      number;
    info_url:                        string;
    wiki_url:                        string;
    social_media_links:              any[];
}

export type Country = {
    id:                        number;
    name:                      CountryName;
    alpha_2_code:              Alpha2_Code;
    alpha_3_code:              Alpha3_Code;
    nationality_name:          NationalityName;
    nationality_name_composed: NationalityNameComposed;
}

export enum Alpha2_Code {
    Mh = "MH",
    Us = "US",
}

export enum Alpha3_Code {
    Mhl = "MHL",
    Usa = "USA",
}

export enum CountryName {
    MarshallIslands = "Marshall Islands",
    UnitedStatesOfAmerica = "United States of America",
}

export enum NationalityName {
    American = "American",
    Marshallese = "Marshallese",
}

export enum NationalityNameComposed {
    Americano = "Americano",
    Marshallese = "Marshallese",
}

export enum LocationResponseMode {
    Normal = "normal",
}

export type Status = {
    id:              number;
    name:            string;
    abbrev:          string;
    celestial_body?: CelestialBodyElement;
    description?:    string;
}

export type CelestialBodyElement = {
    response_mode: LaunchServiceProviderResponseMode;
    id:            number;
    name:          CelestialBodyName;
}

export enum CelestialBodyName {
    Earth = "Earth",
    Falcon = "Falcon",
    Falcon9 = "Falcon 9",
}

export type Pad = {
    id:                           number;
    url:                          string;
    active:                       boolean;
    agencies:                     PadAgency[];
    name:                         PadName;
    image:                        Image | null;
    description:                  null | string;
    info_url:                     null;
    wiki_url:                     string;
    map_url:                      string;
    latitude:                     number;
    longitude:                    number;
    country:                      Country;
    map_image:                    string;
    total_launch_count:           number;
    orbital_launch_attempt_count: number;
    fastest_turnaround:           FastestTurnaround;
    location:                     Location;
}

export type PadAgency = {
    response_mode: LocationResponseMode;
    id:            number;
    url:           string;
    name:          Credit;
    abbrev:        string;
    type:          Type;
    featured:      boolean;
    country:       Country[];
    description:   string;
    administrator: string;
    founding_year: number;
    launchers:     string;
    spacecraft:    string;
    parent:        null;
    image:         Image;
    logo:          Image;
    social_logo:   Image;
}

export enum FastestTurnaround {
    P1Dt21H = "P1DT21H",
    P2Dt7H48M21S = "P2DT7H48M21S",
    P56Dt19H41M = "P56DT19H41M",
}

export type Location = {
    response_mode:       LocationResponseMode;
    id:                  number;
    url:                 string;
    name:                string;
    celestial_body:      LocationCelestialBody;
    active:              boolean;
    country:             Country;
    description:         string;
    image:               Image;
    map_image:           string;
    longitude:           number;
    latitude:            number;
    timezone_name:       TimezoneName;
    total_launch_count:  number;
    total_landing_count: number;
}

export type LocationCelestialBody = {
    response_mode:            LocationResponseMode;
    id:                       number;
    name:                     CelestialBodyName;
    type:                     Type;
    diameter:                 number;
    mass:                     number;
    gravity:                  number;
    length_of_day:            LengthOfDay;
    atmosphere:               boolean;
    image:                    Image;
    description:              string;
    wiki_url:                 string;
    total_attempted_launches: number;
    successful_launches:      number;
    failed_launches:          number;
    total_attempted_landings: number;
    successful_landings:      number;
    failed_landings:          number;
}

export enum LengthOfDay {
    The1000000 = "1 00:00:00",
}

export enum TimezoneName {
    AmericaLosAngeles = "America/Los_Angeles",
    AmericaNewYork = "America/New_York",
    PacificTarawa = "Pacific/Tarawa",
}

export enum PadName {
    OmelekIsland = "Omelek Island",
    SpaceLaunchComplex40 = "Space Launch Complex 40",
    SpaceLaunchComplex4E = "Space Launch Complex 4E",
}

export type Program = {
    response_mode:   LocationResponseMode;
    id:              number;
    url:             string;
    name:            string;
    image:           Image;
    info_url:        null | string;
    wiki_url:        string;
    description:     string;
    agencies:        LaunchServiceProvider[];
    start_date:      Date;
    end_date:        null;
    mission_patches: any[];
    type:            Type;
}

export type Rocket = {
    id:            number;
    configuration: Configuration;
}

export type Configuration = {
    response_mode: LaunchServiceProviderResponseMode;
    id:            number;
    url:           string;
    name:          ConfigurationName;
    families:      CelestialBodyElement[];
    full_name:     FullName;
    variant:       string;
}

export enum FullName {
    Falcon1 = "Falcon 1",
    Falcon9V10 = "Falcon 9 v1.0",
    Falcon9V11 = "Falcon 9 v1.1",
}

export enum ConfigurationName {
    Falcon1 = "Falcon 1",
    Falcon9 = "Falcon 9",
}
