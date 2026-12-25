
import os
import threading
from pathlib import Path
from datetime import datetime, timezone
from uuid import uuid4

import pandas as pd

FILE = Path(
    os.environ.get(
        'CAREERSHIELD_XLSX',
        str(
            Path(__file__).resolve().parents[1]
            / 'data'
            / 'careershield_records.xlsx'
        )
    )
)

LOCK = threading.RLock()

COLUMNS = {
    'Job_Analyses': [
        'analysis_id',
        'created_at',
        'job_title',
        'company_name',
        'job_text',
        'source_url',
        'source',
        'posted_at',
        'location',
        'score',
        'risk_label',
        'verdict',
        'verification_status',
        'verification_evidence',
        'extraction_status',
        'indicators',
        'explanation'
    ],
    'Chat_History': [
        'chat_id',
        'analysis_id',
        'created_at',
        'question',
        'answer'
    ],
    'Rule_Catalog': [
        'rule_id',
        'description',
        'weight',
        'example_pattern',
        'active'
    ]
}


def _write_frames(frames, destination):
    with pd.ExcelWriter(
        destination,
        engine='openpyxl'
    ) as writer:

        for name, df in frames.items():
            df.to_excel(
                writer,
                sheet_name=name,
                index=False
            )


def _load_frames():
    frames = {}

    if FILE.exists():

        with pd.ExcelFile(
            FILE,
            engine='openpyxl'
        ) as workbook:

            for name, columns in COLUMNS.items():

                if name in workbook.sheet_names:
                    df = pd.read_excel(
                        workbook,
                        sheet_name=name
                    ).fillna('')
                else:
                    df = pd.DataFrame()

                for column in columns:
                    if column not in df.columns:
                        df[column] = ''

                frames[name] = df

    else:

        for name, columns in COLUMNS.items():
            frames[name] = pd.DataFrame(columns=columns)

    return frames


def _save(frames):

    FILE.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    # Unique temporary file prevents filename conflicts.
    tmp = FILE.with_name(
        f'{FILE.stem}.{uuid4().hex}.tmp.xlsx'
    )

    try:

        _write_frames(frames, tmp)

        # Atomic replacement after successful Excel write.
        os.replace(tmp, FILE)

    except PermissionError as exc:

        raise PermissionError(
            'Cannot update CareerShield Excel database. '
            'Close careershield_records.xlsx if it is open '
            'in Microsoft Excel, then retry.'
        ) from exc

    finally:

        if tmp.exists():
            try:
                tmp.unlink()
            except OSError:
                pass


def initialize():

    with LOCK:

        FILE.parent.mkdir(
            parents=True,
            exist_ok=True
        )

        # Create workbook only when it does not exist.
        if not FILE.exists():

            frames = {
                name: pd.DataFrame(columns=columns)
                for name, columns in COLUMNS.items()
            }

            _save(frames)
            return

        # Check whether schema migration is required.
        needs_update = False

        with pd.ExcelFile(
            FILE,
            engine='openpyxl'
        ) as workbook:

            for name, columns in COLUMNS.items():

                if name not in workbook.sheet_names:
                    needs_update = True
                    break

                existing_columns = pd.read_excel(
                    workbook,
                    sheet_name=name,
                    nrows=0
                ).columns.tolist()

                if any(
                    column not in existing_columns
                    for column in columns
                ):
                    needs_update = True
                    break

        # Rewrite only when new columns or sheets are required.
        if needs_update:

            frames = _load_frames()
            _save(frames)


def read(sheet):

    with LOCK:

        if sheet not in COLUMNS:
            raise ValueError(
                f'Unknown database sheet: {sheet}'
            )

        # Reading must never rewrite the Excel workbook.
        if not FILE.exists():
            initialize()

        frames = _load_frames()

        return frames[sheet].fillna('')


def append(sheet, record):

    with LOCK:

        if sheet not in COLUMNS:
            raise ValueError(
                f'Unknown database sheet: {sheet}'
            )

        initialize()

        frames = _load_frames()

        new_record = {
            column: record.get(column, '')
            for column in COLUMNS[sheet]
        }

        frames[sheet] = pd.concat(
            [
                frames[sheet],
                pd.DataFrame([new_record])
            ],
            ignore_index=True
        )

        _save(frames)


def now():
    return datetime.now(
        timezone.utc
    ).isoformat(timespec='seconds')


def new_id():
    return str(uuid4())
