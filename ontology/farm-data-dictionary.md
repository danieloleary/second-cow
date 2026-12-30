# Farm data dictionary

Find a term you see in your records, learn what it means, and find out what else you need to trust it. The examples are fictional, and not farm recommendations. [Machine-readable dictionary](farm-data-dictionary.json) · [How to interpret your own export](semantic-layer.md).

This is a farmer-facing view of shared concepts, not a new engine schema. Vendor field names are candidates, not automatic mappings. Confirm your farm’s item definitions, units and dates.

## Cow records

| Term | What it means | What to check | Do not confuse with |
|---|---|---|---|
| Barn number | The farm’s label for an animal. | Preserve leading zeros; match within the same herd/source with birth date. | Official ID or proof of identity across farms. |
| Days in milk (DIM) | Days reported since the start of the current lactation. | Compare on matching cutoff and lactation definition; if computing date difference, label the convention. | Days open, age, or duration of pregnancy. |
| Lactation number | The current lactation sequence reported by the herd software. | Check whether heifers or non-milking cows use special codes. | Age, number of calves, or number of completed lactations. |
| Reported reproductive status | The software’s current reproductive label or code. | Use the code legend; compare against chronological events. | A new pregnancy exam or confirmed current biological state. |
| Body weight | A measured or reported animal weight. | Compare same weigh conditions/method; label estimates. | Feed weight or group weight. |

## Milk & quality

| Term | What it means | What to check | Do not confuse with |
|---|---|---|---|
| Milk per milking | Milk amount recorded for one milking. | Sum distinct complete milkings in the same day only with known coverage. | 24-hour yield, expected yield, or bulk tank milk. |
| Daily milk yield | Milk amount over a defined 24-hour reporting window. | Compare like windows; disclose missing milkings and calculation method. Do not sum duplicate daily totals or test-day samples into a daily or herd total. A value named MILK or milk_yield is not necessarily daily; distinguish record type and time window. | Last test-day milk, one milking or farm shipments. |
| Test-day milk (MILK) | Reported milk yield for a milk test day. | Compare only known test dates and methods; do not call it today’s output. A cow test-day median is not a bulk tank measurement; never merge test-day values into daily production. | Live meter value or latest daily yield. |
| Milk fat % | Fat concentration in a milk sample or reported milk result. | Compare like samples; use milk-mass weighting when computing pooled concentration. | Fat yield (mass per test day or lactation), or fraction without scale. |
| Milk protein % | Protein concentration on the reported basis. | Check definition and basis before comparing; use milk-mass weighting for pooling. | Protein mass or lactation yield, or true and crude protein interchangeably. |
| Somatic cell count (SCC) | Cells reported in a measured or estimated milk sample. | Multiply by 1,000 only when source explicitly reports thousands; compare same sample scope and method. Keep composite, quarter and bulk sample scopes separate; a linear/log score is a transformed value, not a count. Median cow test-day SCC is not bulk SCC; use a tank sample or compatible shipped-volume weighting. | Electrical conductivity, mastitis diagnosis, or linear score. |
| Milk conductivity | How readily the milk conducts electricity, as reported by the instrument. | Compare same method, site and temperature basis; a conversion requires declared units. | Measured SCC or a confirmed infection. |

## Collars & sensors

| Term | What it means | What to check | Do not confuse with |
|---|---|---|---|
| Rumination duration | Time the device estimates the cow spent ruminating. | Compare like windows and device methods; missing blocks are not zero minutes. | Direct observed chewing, activity index, deviation from baseline, or a diagnosis. |
| Activity index | A source-specific activity count, score or index; the name alone does not establish the measured quantity. | Compare only the documented scale and compatible device/version; do not convert unknown scores to minutes. Counts/day is not steps or a generic vendor score. | Step count, activity duration, or another vendor scale without demonstrated equivalence. |
| Lying duration | Time a device records or estimates that a cow was lying down during a stated window. | Convert minutes to hours by dividing by 60 only for compatible complete windows. Keep lying duration separate from lying bouts and missing packets. | Number of lying bouts, steps, or a diagnosis. |
| Animal temperature | Temperature at the device’s specified body location. | Convert F/C only with declared unit; compare same site and method. Reticular, rumen, ear and skin measurements must keep their individual sites. | Ambient temperature or another body site. |
| Air temperature | Air temperature measured at a known location. | Match location/time and measurement basis. | Animal body temperature. |
| Relative humidity | Relative humidity at a measured location and time. | Confirm 0–1 fraction vs 0–100 percent; match sensor/location and time. | Absolute humidity or a heat-stress diagnosis. |

## Feed & money

| Term | What it means | What to check | Do not confuse with |
|---|---|---|---|
| Feed weight as fed | Feed weight including its moisture. | Keep delivery, offered, refusals and consumption separate. | Dry matter intake or feed actually eaten. |
| Dry matter fraction | The fraction of feed mass remaining after water is removed. | Multiply matched as-fed mass by fraction; mark estimates and do not transfer unmatched sample. | As-fed mass, nutrient concentration or dry matter intake. |
| Dry matter intake (DMI) | Dry mass eaten; measured or estimated for the defined animal/group and interval. | Only divide a group total by an eligible group denominator for a labeled group average. | Feed delivered, feed offered, or individual cow intake inferred from pen mean. |
| Feed unit price | A rate from a feed contract or invoice for a specified quantity and basis. | Match contract quantity, price basis and effective period; distinguish short ton and metric tonne. An ingredient usage report cost total is not a unit rate. | Cash paid, delivered amount, or price from a draft amendment. |
| Milk revenue | Revenue recorded on a milk statement for a stated period. | Match period and population before comparison to feed cost; clarify gross vs net. A price rate multiplied by a shipment quantity is calculated revenue, not proof of payment. | Milk volume, margin, profit or forecast. |
| Income over feed cost | Milk revenue less feed cost for the same scope and period; the management KPI divides that difference by cow-days in the period. | Label the total difference and the per-cow-day KPI separately. Divide by known cow-days only; all derived values are calculations, not sensor measurements. Never use reference prices as actual farm payments. | Net farm profit; labor, rent and other costs are not included. |

## References

- [VAS DairyComp standard items](https://vas.com/help/en-us/dairy/pulse-platform/command-line/dairycomp-standard-items)
- [VAS DairyComp command line and report items](https://vas.com/help/en-us/dairycomp/commandline-overview)
- [VAS DairyComp vocabulary and command summary](https://dc-help.vas.com/Resources/Images/ref-guide/command-line/DC305%20Vocabulary%20and%20Command%20Summary.pdf)
- [ICAR Guidelines: Cattle Milk Recording](https://wiki.icar.org/index.php/Section_02_%E2%80%93_Cattle_Milk_Recording)
- [ICAR Guidelines: Testing and checking recording devices](https://wiki.icar.org/index.php/Section_11_%E2%80%93_Testing%2C_Approval_and_Checking_of_Measuring%2C_Recording_and_Sampling_Devices)
- [ICAR Guidelines: On-farm milk analysis](https://wiki.icar.org/index.php/Section_13_%E2%80%93_On-farm_Milk_Analysis)
- [ICAR Guidelines: Bovine functional traits](https://wiki.icar.org/index.php/Section_07_%E2%80%93_Bovine_Functional_Traits)
- [ICAR ADE v1.5.1 (exchange schema; device outputs not automatically equivalent)](https://github.com/adewg/ICAR/tree/v1.5.1)
- [USDA AMS: Calculating Dry Matter Intake from Pasture (basis definition only)](https://www.ams.usda.gov/rules-regulations/organic/handbook/5017-1)
- [UCUM common units](https://ucum.org/docs/common-units)
- [Second Cow proposed local semantic contract; no vendor mapping implied](semantic-layer.md)
