import json
import unittest
from unittest.mock import patch
from fastapi import FastAPI
from fastapi.testclient import TestClient
from server import assistant


class AssistantTests(unittest.TestCase):
    def setUp(self):
        app = FastAPI()
        app.include_router(assistant.router)
        self.client = TestClient(app)
        self.brief = dict(sector='Papelaria', goal='Contato', details='Cadernos')
        assistant.recent.clear()

    @patch.dict('os.environ', GeminiAPIKey='')
    def test_unavailable(self):
        self.assertEqual(self.client.post('/studio/suggest', json=self.brief).status_code, 503)

    @patch.dict('os.environ', GeminiAPIKey='test-only')
    @patch('server.assistant.build_opener')
    def test_response_and_limits(self, opener):
        response = opener.return_value.open.return_value.__enter__.return_value
        response.read.return_value = json.dumps({'candidates':[{'content':{'parts':[
            {'text':'{"headline":"Arte","description":"Cadernos"}'}
        ]}}]})
        def send(**fields):
            return self.client.post('/studio/suggest', json={**self.brief, **fields})
        self.assertEqual(send(email='test@example.org').status_code, 422)
        self.assertEqual(send().json(), dict(headline='Arte', description='Cadernos'))
        response.read.return_value = '{}'
        for _ in range(3):
            self.assertEqual(send().status_code, 502)
        self.assertEqual(send().status_code, 429)
