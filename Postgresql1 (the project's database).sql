--
-- PostgreSQL database dump
--

\restrict F6lvWruIClbnb2h32GLHJZIWbTt1ccdou9TPX7GB1FcsZwjkf5XEdCzEfA5SdRi

-- Dumped from database version 18.3
-- Dumped by pg_dump version 18.3

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: accounts; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.accounts (
    name character varying(255),
    pw character varying(255),
    id integer NOT NULL
);


ALTER TABLE public.accounts OWNER TO postgres;

--
-- Name: accounts_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

ALTER TABLE public.accounts ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.accounts_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: tasks; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.tasks (
    task1 character varying(255),
    task2 character varying(255),
    task3 character varying(255),
    id integer NOT NULL,
    fk integer
);


ALTER TABLE public.tasks OWNER TO postgres;

--
-- Data for Name: accounts; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.accounts (name, pw, id) FROM stdin;
Hassan	$2b$10$uE18HzESSbzcbNsZ83Om6uikxQewCTyAeMDTydfhXAtFkwC35is8O	1
Dalia	$2b$10$MUXAFTRj8ZTnoDbHaxQf8ugp/u3f5QREpLJ24YiF/Gj7tfC3TwQZC	2
\.


--
-- Data for Name: tasks; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.tasks (task1, task2, task3, id, fk) FROM stdin;
\.


--
-- Name: accounts_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.accounts_id_seq', 2, true);


--
-- Name: accounts accounts_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.accounts
    ADD CONSTRAINT accounts_pkey PRIMARY KEY (id);


--
-- Name: tasks tasks_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tasks
    ADD CONSTRAINT tasks_pkey PRIMARY KEY (id);


--
-- Name: accounts username_uniqueness; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.accounts
    ADD CONSTRAINT username_uniqueness UNIQUE (name);


--
-- Name: tasks fk_accounts; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tasks
    ADD CONSTRAINT fk_accounts FOREIGN KEY (fk) REFERENCES public.accounts(id);


--
-- PostgreSQL database dump complete
--

\unrestrict F6lvWruIClbnb2h32GLHJZIWbTt1ccdou9TPX7GB1FcsZwjkf5XEdCzEfA5SdRi

