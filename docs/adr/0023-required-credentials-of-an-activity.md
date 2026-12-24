# ADR 0023 Which credentials an activity needs, and who checks them

Status: proposed, 2026-12-24. AWAI-353, under AWAI-339 and network-awai-apex ADR 0058 (proposed).

## Context

Some activities may only be done by a licensed person or organisation. Today an entry says this at most in prose, and
an entry that says nothing looks the same as one that needs no licence. A bot can never hold such a credential.

## Proposal

1. `itonami.json` gets one optional field, `requires`:

   ```json
   "requires": {
     "status": "unclassified | none | listed",
     "items": [{
       "gate": "sign-lease", "holder": "person | organization | both", "jurisdiction": "JP",
       "credential": "takken-shi", "source": "https://…", "checkedAt": "2026-12-24"
     }]
   }
   ```

   `items` is required and not empty for `listed`, and absent otherwise. `none` needs a `source` too: "needs no
   licence" is a claim like any other. `jurisdiction` is ISO 3166; an activity in a jurisdiction that is not listed is
   not supported there and does nothing.
2. A missing field means `unclassified`, never `none`. An unclassified entry can be read and proposed from; a gate
   that acts for a person or an organisation stays closed.
3. The field states a need. It proves no credential, opens no gate and grants no authority (ADR 0001).

## Migration of existing entries

| Entry | On the day the field arrives | Later |
|---|---|---|
| activity entries (blueprints, actors, apps) | no edit; read as `unclassified` | the inventory (AWAI-340) sets `none` or `listed`, with a source |
| bot profiles | no edit; every act beyond reading and saving is already blocked (ADR 0022) | inherits the field of the activity it names |
| skills, datasets, libraries, APIs | the field is refused there; they perform no activity | none |

No entry is set to `none` by a script. The count per status is published with the index, so the unclassified rest stays visible.

## Who does what

| Question | Owner | Not done there |
|---|---|---|
| Does the activity need a credential, and where? | this field; the mapping tables are AWAI-351 | checking a person |
| Is the publisher of an app a real person or organisation? | the store gate, JUN-418 and JUN-421/422 | whether the activity is allowed |
| Are the published bytes the reviewed ones? | the review pipeline, JUN-424 (pinned revision, sha256, signed CID, static review) | whether a licence is needed |
| Does the code refuse without the credential? | the governor of the activity, with a refusal test | declaring the need |
| Does the holder's credential count (L0 to L2)? | ADR 0058 of network-awai-apex, the signature gate | the registry never stores a credential |

One check joins them. In the JUN-424 review, every `gate` listed here must have a refusal test in the governor of the
same pinned revision, and a governor gate without an entry here fails the review.

## Consequences

- Nothing changes in the schema until ADR 0058 is accepted, because `holder` and the levels come from it.
- The first entry to fill is real estate (ISIC 6810), the only one with gates in code when AWAI-339 was written.
