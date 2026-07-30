import { useSelector } from "react-redux";
import { NavBar } from "../components/navbar"
import { clearSearched, search_content, update_searchStatus, type Events } from "../redux/eventsSlice";
import { useAppDispatch } from "../redux/hooks"
import type { RootState } from "../redux/store";
import { useEffect, useState } from "react";
import styled from "styled-components";
import { Text_One, Text_Two, Tittle_Two } from "../components/texts";
import { PageDivisor } from "../components/divisor";
import { palette } from "../common/styles";
import { Button } from "../components/button";
import { EventCard } from "../components/eventCard";
import { fetchRecommendedEvents, fetchEventsByType } from "../requests/eventsRequest";
import { useTranslation } from "react-i18next";
import { useObserver } from "../common/observer";
import { enableModal } from "../redux/modalsSlice";
import { Categories } from "../common/categories";

const Board = styled.div`
    border-radius: 1rem;
    padding: 1rem;
    border: 0.1rem solid ${palette.gray};
    width: 80%;
    max-width: 80%;
    display: flex;
    justify-content: center;
    align-items: center;
    max-height: fit-content;
`

const InsideBoard = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    max-width: 40%;
`

const Category = styled.div`
    margin-top: 3rem;
    margin-bottom: 3rem;
    display: flex;
    flex-direction: column;
    align-self: flex-start;

`

const EventContainer = styled.div`
    display: flex;
    flex-wrap: wrap;
    @media(max-width: 768px){
        justify-content: center;
    }
`

export const HomePage = () => {
    const dispatch = useAppDispatch();
    const recommendedEvents = useSelector((state: RootState) => state.events.EventsRecommended)
    const { t } = useTranslation();
    const { ref, visible } = useObserver();

    const [sections, setSections] = useState<{
        section_one: Events[];
        section_two: Events[];
        section_three: Events[];
    }>({
        section_one: [],
        section_two: [],
        section_three: [],
    });

    const [sectionsName, setSectionsName] = useState({
        section_one: "",
        section_two: "",
        section_three: "",
    })

    useEffect(() => {
        dispatch(update_searchStatus(false))
        dispatch(search_content(''))
        dispatch(clearSearched())
        dispatch(fetchRecommendedEvents())

        const loadSections = async () => {

            const selectedTypes = [...Categories].sort(() => Math.random() - 0.5).slice(0, 3)

            setSectionsName({
                section_one: selectedTypes[0],
                section_two: selectedTypes[1],
                section_three: selectedTypes[2],
            });
            const [section_one, section_two, section_three] = await Promise.all([
                dispatch(fetchEventsByType(selectedTypes[0])).unwrap(),
                dispatch(fetchEventsByType(selectedTypes[1])).unwrap(),
                dispatch(fetchEventsByType(selectedTypes[2])).unwrap(),
            ]);

            setSections({
                section_one,
                section_two,
                section_three,
            })
        }

        loadSections();
    }, [dispatch])

    return (
        <>
            <NavBar />
            <PageDivisor ref={ref} $visible={visible}>
                <Board>
                    <InsideBoard>

                        <Tittle_Two>{t('home.businessAplication')}</Tittle_Two>
                        <Text_Two>{t('home.bam')}
                        </Text_Two>
                        <Button onClick={() => {
                            dispatch(enableModal('apply'))
                        }}>{t('home.apply')}</Button>
                    </InsideBoard>
                </Board>
                <Category>
                    <Tittle_Two>
                        {t('home.recommended')}
                    </Tittle_Two>
                    <EventContainer>
                        {
                            recommendedEvents.length == 0 ? (
                                <Text_One>{t('home.notRecommended')}</Text_One>
                            ) : (
                                <>
                                    {
                                        recommendedEvents.map((e) => {
                                            return (
                                                <EventCard
                                                    event={e}
                                                    key={e.id}
                                                />
                                            )
                                        })
                                    }
                                </>
                            )
                        }
                    </EventContainer>
                </Category>

                <Category>
                    <Tittle_Two>
                        {t('home.eventType')} {sectionsName.section_one}
                    </Tittle_Two>
                    <EventContainer>
                        {
                            sections.section_one.length == 0 ? (
                                <Text_One>{t('home.notEventType')} {sectionsName.section_one}</Text_One>
                            ) : (
                                <>
                                    {
                                        sections.section_one.map((e) => {
                                            return (
                                                <EventCard
                                                    event={e}
                                                    key={e.id}
                                                />
                                            )
                                        })
                                    }
                                </>
                            )
                        }
                    </EventContainer>
                </Category>

                <Category>
                    <Tittle_Two>
                        {t('home.eventType')} {sectionsName.section_two}
                    </Tittle_Two>
                    <EventContainer>
                        {
                            sections.section_two.length == 0 ? (
                                <Text_One>{t('home.notEventType')} {sectionsName.section_two}</Text_One>
                            ) : (
                                <>
                                    {
                                        sections.section_two.map((e) => {
                                            return (
                                                <EventCard
                                                    event={e}
                                                    key={e.id}
                                                />
                                            )
                                        })
                                    }
                                </>
                            )
                        }
                    </EventContainer>
                </Category>

                <Category>
                    <Tittle_Two>
                        {t('home.eventType')} {sectionsName.section_three}
                    </Tittle_Two>
                    <EventContainer>
                        {
                            sections.section_three.length == 0 ? (
                                <Text_One>{t('home.notEventType')} {sectionsName.section_three}</Text_One>
                            ) : (
                                <>
                                    {
                                        sections.section_three.map((e) => {
                                            return (
                                                <EventCard
                                                    event={e}
                                                    key={e.id}
                                                />
                                            )
                                        })
                                    }
                                </>
                            )
                        }
                    </EventContainer>
                </Category>
            </PageDivisor>

        </>
    )
}