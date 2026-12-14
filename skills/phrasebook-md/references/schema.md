# Phrasebook JSON

One trip is one JSON object. The JSON Schema is in [../schema.json](../schema.json).

## Top level

| Field | Required | Type | Limit | What it holds |
| --- | --- | --- | --- | --- |
| `title` | yes | text | 80 characters | The trip title, such as "Lisbon weekend". |
| `to` | yes | language | | The language of the phrases. |
| `sets` | yes | list of sets | 1 to 8 sets | The phrase sets. |
| `from` | no | language | | The traveller's language. Default `en`. |
| `subtitle` | no | text | 60 characters | A line under the title on the cover. |
| `footer` | no | text | 100 characters | A line on the back cover and the cheat sheet. |
| `theme` | no | theme id | | Default `airmail`. See [themes.md](themes.md). |
| `paper` | no | `a4` or `letter` | | Default `a4`. |
| `$schema` | no | URL | | Lets editors check the file. |

Any other field is an error.

## Language

`{ "lang": "pt-PT", "name": "Portuguese" }`. `lang` is a language tag (`en`, `pt-PT`, `ja`, `ar`, `he`, `th`, `hi`, `ru`, `el`, `zh`, `ko`). `name` is optional and defaults to the English name of the tag.

## Set

| Field | Required | What it holds |
| --- | --- | --- |
| `name` | yes | Up to 40 characters, such as "Directions". |
| `kind` | no | `greetings`, `food`, `directions`, `emergencies`, `shopping` or `custom`. Picks the page icon. |
| `phrases` | yes | 1 to 14 phrases. A book holds 80 phrases at most. |

## Phrase

| Field | Required | What it holds |
| --- | --- | --- |
| `say` | yes | The phrase in the traveller's language. Up to 140 characters. |
| `text` | yes | The phrase in the target language. Up to 140 characters. |
| `sound` | no | The pronunciation, only when the user gives it. Up to 140 characters. |
| `note` | no | A short usage note, such as "Women say obrigada." Up to 80 characters. |

The engine copies every phrase as written. It does not translate and it does not guess a pronunciation. All text is escaped.

## Example

```json
{
  "title": "Lisbon weekend",
  "from": { "lang": "en", "name": "English" },
  "to": { "lang": "pt-PT", "name": "Portuguese" },
  "theme": "airmail",
  "sets": [
    {
      "name": "Greetings",
      "kind": "greetings",
      "phrases": [
        { "say": "Hello", "text": "Olá", "sound": "oh-LAH" },
        { "say": "Thank you", "text": "Obrigado", "note": "Women say obrigada." }
      ]
    }
  ]
}
```
